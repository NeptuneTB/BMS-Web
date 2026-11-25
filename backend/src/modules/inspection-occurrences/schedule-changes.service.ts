import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { can, type AuthUser } from '../../common/auth/auth-user.ts';
import {
  OPEN_RECORD_STATUSES,
  RecordStatus,
} from '../../common/enums/record-status.enum.ts';
import { isYmd, parseYmd, ymd } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import type { Prisma } from '../../generated/prisma/client.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import { OutboxService } from '../outbox/outbox.service.ts';
import type { CreateScheduleChangeDto } from './dto/schedule-change.dto.ts';
import { toScheduleChange } from './record.mapper.ts';

const INCLUDE = {
  requestedBy: { select: { username: true } },
} as const;

/**
 * คำขอเลื่อน / ข้ามรอบตรวจ (open-questions ข้อ 5): ช่างส่งคำขอพร้อมเหตุผล → Admin อนุมัติ / ปฏิเสธ
 * - ยื่นได้เฉพาะรายการที่ รอดำเนินการ / กำลังดำเนินการ และมีคำขอรออนุมัติได้ทีละ 1 รายการ
 * - ผู้มีสิทธิ์อนุมัติยื่นเอง = อนุมัติทันที
 * - อนุมัติเลื่อน → เปลี่ยนวันที่ของรายการ (รอบถัดไปยังนับจากวันที่ตามรอบเดิม)
 * - อนุมัติข้าม → สถานะ ข้ามรอบ แล้วสร้างรอบถัดไป (ถ้าตั้งรอบไว้)
 */
@Injectable()
export class ScheduleChangesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService,
    private readonly audit: AuditLogsService,
  ) {}

  /** คำขอทั้งหมดของรายการ (ใหม่ก่อน) */
  async listForRequest(requestId: string) {
    const rows = await this.prisma.scheduleChangeRequest.findMany({
      where: { requestId },
      include: INCLUDE,
      orderBy: { createdAt: 'desc' },
    });
    return rows.map(toScheduleChange);
  }

  /** คำขอทุกรายการ (?status=) พร้อมอุปกรณ์ — หน้ารออนุมัติ */
  async list(status?: 'PENDING' | 'APPROVED' | 'REJECTED') {
    const rows = await this.prisma.scheduleChangeRequest.findMany({
      where: status ? { status } : {},
      include: { ...INCLUDE, request: { include: { device: true } } },
      orderBy: { createdAt: status === 'PENDING' ? 'asc' : 'desc' },
      take: 200,
    });
    return rows.map((c) => ({
      ...toScheduleChange(c),
      requestDate: ymd(c.request.date),
      device: toDevice(c.request.device),
    }));
  }

  async create(requestId: string, dto: CreateScheduleChangeDto, actor: AuthUser) {
    if (dto.type === 'POSTPONE' && !isYmd(dto.toDate))
      throw new BadRequestException('วันที่ใหม่ไม่ถูกต้อง');
    const reviewer = can(actor, 'schedule.review');
    const change = await this.prisma.$transaction(async (tx) => {
      // ล็อกแถว Request กันยื่นคำขอซ้อนพร้อมกัน
      await tx.$queryRaw`SELECT id FROM maintenance_requests WHERE id = ${requestId}::uuid FOR UPDATE`;
      const r = await tx.maintenanceRequest.findUnique({
        where: { id: requestId },
      });
      if (!r) throw new NotFoundException('ไม่พบรายการ');
      if (!OPEN_RECORD_STATUSES.includes(r.status))
        throw new ConflictException(
          'ขอเลื่อน / ข้ามรอบได้เฉพาะรายการที่ รอดำเนินการ / กำลังดำเนินการ',
        );
      if (dto.type === 'POSTPONE' && dto.toDate === ymd(r.date))
        throw new BadRequestException('วันที่ใหม่ต้องไม่ใช่วันเดิม');
      const pending = await tx.scheduleChangeRequest.count({
        where: { requestId, status: 'PENDING' },
      });
      if (pending)
        throw new ConflictException('รายการนี้มีคำขอที่รออนุมัติอยู่แล้ว');
      const c = await tx.scheduleChangeRequest.create({
        data: {
          requestId,
          type: dto.type,
          fromDate: r.date,
          toDate: dto.type === 'POSTPONE' ? parseYmd(dto.toDate!) : null,
          reason: dto.reason,
          requestedById: actor.id,
        },
      });
      if (reviewer) {
        await this.apply(tx, c.id, 'APPROVED', '', actor);
      } else {
        await this.outbox.add(tx, 'schedule-change.requested', {
          changeId: c.id,
        });
      }
      return c;
    });
    await this.audit.record({
      actor: actor.username,
      action: reviewer ? 'schedule-change.approve' : 'schedule-change.request',
      entityType: 'request',
      entityId: requestId,
      detail: {
        changeId: change.id,
        type: dto.type,
        toDate: dto.toDate ?? null,
        reason: dto.reason,
      },
    });
    return this.getOne(change.id);
  }

  /** อนุมัติ / ปฏิเสธ */
  async review(
    id: string,
    result: 'APPROVED' | 'REJECTED',
    note: string,
    actor: AuthUser,
  ) {
    const c = await this.prisma.scheduleChangeRequest.findUnique({
      where: { id },
    });
    if (!c) throw new NotFoundException('ไม่พบคำขอ');
    if (c.status !== 'PENDING')
      throw new ConflictException('คำขอนี้ได้รับการพิจารณาแล้ว');
    await this.prisma.$transaction((tx) =>
      this.apply(tx, id, result, note, actor),
    );
    await this.audit.record({
      actor: actor.username,
      action:
        result === 'APPROVED'
          ? 'schedule-change.approve'
          : 'schedule-change.reject',
      entityType: 'request',
      entityId: c.requestId,
      detail: { changeId: id, type: c.type, note },
    });
    return this.getOne(id);
  }

  private async getOne(id: string) {
    const c = await this.prisma.scheduleChangeRequest.findUniqueOrThrow({
      where: { id },
      include: INCLUDE,
    });
    return toScheduleChange(c);
  }

  /** บันทึกผลการพิจารณา + ปรับรายการ (ใน transaction) */
  private async apply(
    tx: Prisma.TransactionClient,
    id: string,
    result: 'APPROVED' | 'REJECTED',
    note: string,
    actor: AuthUser,
  ) {
    const n = await tx.scheduleChangeRequest.updateMany({
      where: { id, status: 'PENDING' },
      data: {
        status: result,
        reviewedBy: actor.username,
        reviewedAt: new Date(),
        reviewNote: note,
      },
    });
    if (!n.count) throw new ConflictException('คำขอนี้ได้รับการพิจารณาแล้ว');
    const c = await tx.scheduleChangeRequest.findUniqueOrThrow({
      where: { id },
    });
    if (result === 'APPROVED') {
      const upd = await tx.maintenanceRequest.updateMany({
        where: { id: c.requestId, status: { in: OPEN_RECORD_STATUSES } },
        data:
          c.type === 'POSTPONE'
            ? { date: c.toDate! }
            : {
                status: RecordStatus.Skipped,
                submittedAt: null,
                confirmedBy: actor.username,
                confirmedAt: new Date(),
              },
      });
      if (!upd.count)
        throw new ConflictException(
          'รายการไม่ได้อยู่ในสถานะ รอดำเนินการ / กำลังดำเนินการ แล้ว — ปฏิเสธคำขอแทน',
        );
      if (c.type === 'SKIP')
        await this.outbox.add(tx, 'request.round-closed', {
          requestId: c.requestId,
        });
    }
    // แจ้งผู้ยื่น (ถ้าไม่ใช่คนเดียวกับผู้อนุมัติ)
    if (c.requestedById !== actor.id)
      await this.outbox.add(tx, 'schedule-change.reviewed', { changeId: id });
  }
}
