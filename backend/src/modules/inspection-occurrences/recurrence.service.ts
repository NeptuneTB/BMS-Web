import { Injectable, Logger } from '@nestjs/common';
import { CLOSED_ROUND_STATUSES } from '../../common/enums/record-status.enum.ts';
import { addInterval } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { Prisma } from '../../generated/prisma/client.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { emptySig } from './record.mapper.ts';

/**
 * รอบตรวจ: เมื่อรายการที่ตั้งรอบไว้ เสร็จสิ้น / ข้ามรอบ → สร้างรายการของรอบถัดไป (Worker เรียกจาก outbox event)
 * - วันที่ = วันแรกของชุด + (รอบที่ × ระยะ) — นับจากวันที่กำหนด ไม่ใช่วันที่ทำเสร็จ และไม่ไหลตามการเลื่อน
 * - กันซ้ำด้วย unique (series_id, series_seq): เรียกซ้ำกี่ครั้งก็ได้รายการเดียว (idempotent)
 * - คัดลอกเฉพาะข้อมูลส่วน Request (ไม่คัดลอกผลตรวจ / ลายเซ็น / ไฟล์แนบ)
 */
@Injectable()
export class RecurrenceService {
  private readonly logger = new Logger('Recurrence');

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
  ) {}

  /** คืน id ของรอบถัดไป (สร้างใหม่ หรือมีอยู่แล้ว) — null = ไม่ต้องสร้าง */
  async createNextRound(requestId: string): Promise<string | null> {
    const r = await this.prisma.maintenanceRequest.findUnique({
      where: { id: requestId },
    });
    if (
      !r ||
      !r.recurrenceUnit ||
      !r.recurrenceInterval ||
      !r.seriesId ||
      r.seriesSeq === null ||
      !r.seriesStart ||
      !CLOSED_ROUND_STATUSES.includes(r.status)
    )
      return null;
    const seq = r.seriesSeq + 1;
    const date = addInterval(
      r.seriesStart,
      r.recurrenceUnit,
      seq * r.recurrenceInterval,
    );
    const existing = await this.prisma.maintenanceRequest.findUnique({
      where: { seriesId_seriesSeq: { seriesId: r.seriesId, seriesSeq: seq } },
      select: { id: true },
    });
    if (existing) return existing.id;
    const person = (v: unknown) => {
      const p = (v ?? {}) as { company?: string; name?: string };
      return { ...emptySig(), company: p.company ?? '', name: p.name ?? '' };
    };
    try {
      const next = await this.prisma.maintenanceRequest.create({
        data: {
          deviceId: r.deviceId,
          date,
          plannedDate: date,
          service: r.service,
          description: r.description,
          location: r.location,
          servicePerson: person(r.servicePerson),
          customer: person(r.customer),
          inspection: {},
          autoConfirmHours: r.autoConfirmHours,
          recurrenceUnit: r.recurrenceUnit,
          recurrenceInterval: r.recurrenceInterval,
          seriesId: r.seriesId,
          seriesSeq: seq,
          seriesStart: r.seriesStart,
          createdById: r.createdById,
        },
      });
      await this.audit.record({
        actor: null,
        action: 'request.next-round',
        entityType: 'request',
        entityId: next.id,
        detail: { from: r.id, seq, date: date.toISOString().slice(0, 10) },
      });
      this.logger.log(`สร้างรอบถัดไป ${next.id} (รอบที่ ${seq})`);
      return next.id;
    } catch (e) {
      // อีก Worker สร้างไปพร้อมกัน → ใช้ของที่มีอยู่
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      ) {
        const again = await this.prisma.maintenanceRequest.findUnique({
          where: {
            seriesId_seriesSeq: { seriesId: r.seriesId, seriesSeq: seq },
          },
          select: { id: true },
        });
        return again?.id ?? null;
      }
      throw e;
    }
  }
}
