import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { can, type AuthUser } from '../../common/auth/auth-user.ts';
import {
  CLOSED_ROUND_STATUSES,
  OPEN_RECORD_STATUSES,
  RecordStatus,
} from '../../common/enums/record-status.enum.ts';
import type { RecurrenceUnit } from '../../common/enums/recurrence.enum.ts';
import {
  isYmd,
  parseYmd,
  todayStr,
  ymd,
} from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import { OutboxService } from '../outbox/outbox.service.ts';
import type { Prisma } from '../../generated/prisma/client.ts';
import {
  FILE_STORAGE,
  type FileStorageService,
} from '../../integrations/file-storage/file-storage.interface.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { EquipmentRepository } from '../equipment/equipment.repository.ts';
import { AutoConfirmService } from './auto-confirm.service.ts';
import type { CreateRecordDto } from './dto/create-record.dto.ts';
import type {
  SignatureBlockDto,
  UpdateRequestSectionDto,
} from './dto/update-record.dto.ts';
import type {
  MaintenanceRecord,
  NotificationItem,
} from './entities/record.entity.ts';
import { emptySig, toRecord, toSummary } from './record.mapper.ts';
import { RecordsRepository } from './records.repository.ts';

const INSPECTION_MAX_BYTES = 100 * 1024;
const INSPECTION_VALUE_KEYS = new Set([
  'status',
  'text',
  'checked',
  'otherText',
  'installed',
]);

/** Request / งานตรวจ (เดิม records ใน mockup) — สถานะ "รอการยืนยัน" ดู docs/database/state-diagrams.md */
@Injectable()
export class RecordsService {
  private readonly logger = new Logger('Records');

  constructor(
    private readonly repo: RecordsRepository,
    private readonly equipment: EquipmentRepository,
    private readonly autoConfirm: AutoConfirmService,
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService,
    private readonly audit: AuditLogsService,
    @Inject(FILE_STORAGE) private readonly storage: FileStorageService,
  ) {}

  /* ---------- อ่าน ---------- */

  /** รายการ All Requests (?deviceId=&cat=) เรียงตามวันที่ */
  async findAll(filter: {
    deviceId?: string;
    cat?: string;
    createdById?: string;
  }) {
    await this.autoConfirm.sweep();
    const where: Prisma.MaintenanceRequestWhereInput = {
      ...(filter.deviceId ? { deviceId: filter.deviceId } : {}),
      ...(filter.cat ? { device: { cat: filter.cat as never } } : {}),
      ...(filter.createdById ? { createdById: filter.createdById } : {}),
    };
    return (await this.repo.findFull(where)).map(toRecord);
  }

  async findOne(id: string): Promise<MaintenanceRecord> {
    await this.autoConfirm.sweep();
    const r = await this.repo.findOneFull(id);
    if (!r) throw new NotFoundException('ไม่พบรายการ');
    return toRecord(r);
  }

  /** รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (ห่างเท่ากันเลือกอันที่ผ่านมาแล้ว) */
  async findNearest(deviceId: string): Promise<MaintenanceRecord | null> {
    await this.autoConfirm.sweep();
    const today = parseYmd(todayStr());
    const [past, next] = await Promise.all([
      this.repo.findLastOnOrBefore(deviceId, today),
      this.repo.findFirstAfter(deviceId, today),
    ]);
    if (!past && !next) return null;
    if (!past) return toRecord(next!);
    if (!next) return toRecord(past);
    const dp = today.getTime() - past.date.getTime();
    const dn = next.date.getTime() - today.getTime();
    return toRecord(dn < dp ? next : past);
  }

  /** รายการแบบย่อ (My Request / ปฏิทิน) */
  async summaries(where: Prisma.MaintenanceRequestWhereInput) {
    await this.autoConfirm.sweep();
    return (await this.repo.findWithDevice(where)).map(toSummary);
  }

  /** งานที่ยังไม่เสร็จภายใน 30 วันข้างหน้า (Home) — ผู้มีสิทธิ์ยืนยันเห็นงาน รอการยืนยัน ด้วย (ขึ้นก่อน) */
  async upcoming(user: AuthUser): Promise<NotificationItem[]> {
    await this.autoConfirm.sweep();
    const today = parseYmd(todayStr());
    const until = new Date(today.getTime() + 30 * 86400000);
    const rows = await this.repo.findWithDevice({
      OR: [
        { status: { in: OPEN_RECORD_STATUSES }, date: { gte: today, lte: until } },
        ...(can(user, 'records.approve')
          ? [{ status: RecordStatus.PendingConfirmation }]
          : []),
      ],
    });
    const items = rows.map(
      (r): NotificationItem => ({
        recordId: r.id,
        date: ymd(r.date),
        diff: Math.round((r.date.getTime() - today.getTime()) / 86400000),
        status: r.status,
        service: r.service,
        device: toDevice(r.device),
      }),
    );
    const review = items.filter((i) => i.status === RecordStatus.PendingConfirmation);
    return [...review, ...items.filter((i) => !review.includes(i))];
  }

  /** ไฟล์ JSON ของรายการ + อุปกรณ์ (Export) */
  async exportJson(id: string) {
    const r = await this.findOne(id);
    const device = await this.equipment.findById(r.deviceId);
    return JSON.stringify({ ...r, device }, null, 2);
  }

  /* ---------- สร้าง / แก้ไข ---------- */

  /** เพิ่มรายการ — คืน { id } */
  async create(dto: CreateRecordDto, actor: AuthUser) {
    if (!isYmd(dto.date)) throw new BadRequestException('วันที่ไม่ถูกต้อง');
    const dev = await this.equipment.findById(dto.deviceId);
    if (!dev) throw new BadRequestException('ไม่พบอุปกรณ์');
    const date = parseYmd(dto.date);
    const r = await this.repo.create({
      ...seriesFields(date, dto.recurrenceUnit, dto.recurrenceInterval),
      deviceId: dto.deviceId,
      date,
      service: dto.service ?? '',
      description: dto.description ?? '',
      location: dto.location || dev.location,
      servicePerson: emptySig() as unknown as Prisma.InputJsonValue,
      customer: emptySig() as unknown as Prisma.InputJsonValue,
      inspection: {},
      autoConfirmHours: dto.autoConfirmHours || null,
      createdById: actor.id,
    });
    await this.audit.record({
      actor: actor.username,
      action: 'request.create',
      entityType: 'request',
      entityId: r.id,
      detail: {
        deviceId: dto.deviceId,
        date: dto.date,
        ...(dto.recurrenceUnit
          ? {
              recurrence: `${dto.recurrenceInterval ?? 1} ${dto.recurrenceUnit}`,
            }
          : {}),
      },
    });
    return { id: r.id };
  }

  /** Duplicate เป็นวันใหม่ — คัดลอกข้อมูลส่วน Request (ไม่คัดลอกผลตรวจ / ลายเซ็น / ไฟล์แนบ) */
  async duplicate(id: string, date: string, actor: AuthUser) {
    const r = await this.repo.findById(id);
    if (!r) throw new NotFoundException('ไม่พบรายการ');
    return this.create(
      {
        deviceId: r.deviceId,
        date,
        service: r.service,
        description: r.description,
        location: r.location,
        autoConfirmHours: r.autoConfirmHours,
      },
      actor,
    );
  }

  /** Edit ส่วน Request (วันที่ / สถานะ / Service / Location / Description / ยืนยันอัตโนมัติ) */
  async updateRequestSection(
    id: string,
    dto: UpdateRequestSectionDto,
    actor: AuthUser,
  ) {
    const r = await this.getRow(id);
    if (dto.date !== undefined && !isYmd(dto.date))
      throw new BadRequestException('วันที่ไม่ถูกต้อง');
    // เปลี่ยนวันที่ตรง ๆ ได้เฉพาะผู้มีสิทธิ์ยืนยันงาน — ช่างต้องส่งคำขอเลื่อนรอบให้ Admin อนุมัติ
    if (
      dto.date !== undefined &&
      dto.date !== ymd(r.date) &&
      !can(actor, 'records.approve')
    )
      throw new ForbiddenException(
        'เปลี่ยนวันที่เองไม่ได้ — ใช้เมนู "ขอเลื่อนรอบ" ให้ Admin อนุมัติ',
      );
    const data: Prisma.MaintenanceRequestUncheckedUpdateInput = {
      ...(dto.date !== undefined ? { date: parseYmd(dto.date) } : {}),
      ...(dto.service !== undefined ? { service: dto.service } : {}),
      ...(dto.description !== undefined
        ? { description: dto.description }
        : {}),
      ...(dto.location !== undefined ? { location: dto.location } : {}),
      ...(dto.autoConfirmHours !== undefined
        ? { autoConfirmHours: dto.autoConfirmHours || null }
        : {}),
    };
    // เปลี่ยนรอบ → เริ่มชุดใหม่จากรายการนี้ (รอบถัดไปนับจากวันที่ของรายการนี้)
    const recurrenceChanged =
      dto.recurrenceUnit !== undefined &&
      (dto.recurrenceUnit !== r.recurrenceUnit ||
        (dto.recurrenceUnit !== null &&
          (dto.recurrenceInterval ?? 1) !== r.recurrenceInterval));
    if (recurrenceChanged)
      Object.assign(
        data,
        seriesFields(
          dto.date !== undefined ? parseYmd(dto.date) : r.date,
          dto.recurrenceUnit,
          dto.recurrenceInterval,
        ),
      );
    const statusChanged = !!dto.status && dto.status !== r.status;
    if (statusChanged)
      Object.assign(data, this.statusChange(r.status, dto.status!, actor));
    await this.prisma.$transaction(async (tx) => {
      if (statusChanged) {
        // เปลี่ยนเฉพาะเมื่อสถานะยังเป็นค่าเดิม (กันชนกับยืนยันอัตโนมัติ / คนอื่น)
        const n = await tx.maintenanceRequest.updateMany({
          where: { id, status: r.status },
          data: data as Prisma.MaintenanceRequestUncheckedUpdateManyInput,
        });
        if (!n.count)
          throw new ConflictException('สถานะของรายการเปลี่ยนไปแล้ว กรุณาโหลดใหม่');
        await this.emitStatusEvents(tx, id, dto.status!, actor);
      } else {
        await tx.maintenanceRequest.update({ where: { id }, data });
      }
    });
    await this.audit.record({
      actor: actor.username,
      action: 'request.update',
      entityType: 'request',
      entityId: id,
      detail: {
        section: 'request',
        changes: Object.keys(dto),
        ...(dto.status && dto.status !== r.status
          ? { from: r.status, to: dto.status }
          : {}),
      },
    });
  }

  /** Edit ส่วน Inspection (ผลตรวจฟอร์มไฟฟ้า) */
  async updateInspection(id: string, data: unknown, actor: AuthUser) {
    await this.getRow(id);
    const inspection = this.validateInspection(data);
    await this.repo.update(id, { inspection });
    await this.audit.record({
      actor: actor.username,
      action: 'request.update',
      entityType: 'request',
      entityId: id,
      detail: { section: 'inspection' },
    });
  }

  /** Edit ส่วน Service Person / Customer (ชื่อ / บริษัท / ลายเซ็น / วันที่) */
  async updateSignature(
    id: string,
    section: 'service' | 'customer',
    dto: SignatureBlockDto,
    actor: AuthUser,
  ) {
    await this.getRow(id);
    const block = {
      company: dto.company,
      name: dto.name,
      signature: dto.signature,
      date: dto.date,
    };
    await this.repo.update(
      id,
      section === 'service' ? { servicePerson: block } : { customer: block },
    );
    await this.audit.record({
      actor: actor.username,
      action: 'request.update',
      entityType: 'request',
      entityId: id,
      detail: { section },
    });
  }

  /* ---------- สถานะ / การยืนยัน ---------- */

  /** Mark as Completed — Admin ปิดงานเป็น เสร็จสิ้น ได้ทันที */
  async markCompleted(id: string, actor: AuthUser) {
    const r = await this.getRow(id);
    if (r.status === RecordStatus.Completed) return;
    await this.transition(
      id,
      r.status,
      RecordStatus.Completed,
      actor,
      'request.complete',
    );
  }

  /** ช่างส่งงาน -> รอการยืนยัน (เริ่มนับเวลายืนยันอัตโนมัติ) */
  async submit(id: string, actor: AuthUser) {
    const r = await this.getRow(id);
    if (
      r.status !== RecordStatus.Pending &&
      r.status !== RecordStatus.InProgress
    )
      throw new ConflictException(
        'ส่งงานได้เฉพาะรายการที่ รอดำเนินการ / กำลังดำเนินการ',
      );
    await this.transition(
      id,
      r.status,
      RecordStatus.PendingConfirmation,
      actor,
      'request.submit',
    );
  }

  /** Admin ยืนยันงาน -> เสร็จสิ้น */
  async confirm(id: string, actor: AuthUser) {
    const r = await this.getRow(id);
    if (r.status !== RecordStatus.PendingConfirmation)
      throw new ConflictException('รายการนี้ไม่ได้อยู่ในสถานะ รอการยืนยัน');
    await this.transition(
      id,
      r.status,
      RecordStatus.Completed,
      actor,
      'request.confirm',
    );
  }

  /** Admin ส่งงานกลับให้ช่างแก้ -> กำลังดำเนินการ */
  async reject(id: string, note: string | undefined, actor: AuthUser) {
    const r = await this.getRow(id);
    if (r.status !== RecordStatus.PendingConfirmation)
      throw new ConflictException('รายการนี้ไม่ได้อยู่ในสถานะ รอการยืนยัน');
    await this.transition(
      id,
      r.status,
      RecordStatus.InProgress,
      actor,
      'request.reject',
      note ? { note } : undefined,
    );
  }

  /** ลบรายการ + ไฟล์แนบบน NAS */
  async remove(id: string, actor: AuthUser) {
    const r = await this.repo.findOneFull(id);
    if (!r) throw new NotFoundException('ไม่พบรายการ');
    await this.repo.delete(id);
    for (const a of r.attachments) {
      await this.storage
        .deleteObject({ key: a.storageKey })
        .catch((e) =>
          this.logger.error(`ลบไฟล์ ${a.storageKey} ไม่สำเร็จ: ${String(e)}`),
        );
    }
    await this.audit.record({
      actor: actor.username,
      action: 'request.delete',
      entityType: 'request',
      entityId: id,
      detail: {
        deviceId: r.deviceId,
        date: r.date.toISOString().slice(0, 10),
        attachments: r.attachments.length,
      },
    });
  }

  /* ---------- ตัวช่วย ---------- */

  /** ข้อมูลที่ต้องเปลี่ยนเมื่อสถานะเปลี่ยน (กฎเดียวกับ applyStatus ของข้อมูลจำลอง) */
  statusChange(
    from: RecordStatus,
    to: RecordStatus,
    actor: AuthUser,
  ): Prisma.MaintenanceRequestUncheckedUpdateManyInput {
    const approver = can(actor, 'records.approve');
    if (to === RecordStatus.Completed && !approver)
      throw new ForbiddenException(
        'เฉพาะ Admin ยืนยันงานเป็น เสร็จสิ้น ได้ — ให้ส่งงานเป็น รอการยืนยัน',
      );
    if (to === RecordStatus.Skipped && !approver)
      throw new ForbiddenException(
        'ข้ามรอบเองไม่ได้ — ใช้เมนู "ขอข้ามรอบ" ให้ Admin อนุมัติ',
      );
    if (
      (from === RecordStatus.Completed || from === RecordStatus.Skipped) &&
      !approver
    )
      throw new ForbiddenException(
        'งานที่ เสร็จสิ้น / ข้ามรอบ แล้ว เปลี่ยนสถานะได้เฉพาะ Admin',
      );
    if (
      to === RecordStatus.PendingConfirmation &&
      !can(actor, 'records.submit') &&
      !approver
    )
      throw new ForbiddenException('ไม่มีสิทธิ์ส่งงาน');
    const now = new Date();
    return {
      status: to,
      submittedAt: to === RecordStatus.PendingConfirmation ? now : null,
      confirmedBy: to === RecordStatus.Completed ? actor.username : null,
      confirmedAt: to === RecordStatus.Completed ? now : null,
    };
  }

  private async transition(
    id: string,
    from: RecordStatus,
    to: RecordStatus,
    actor: AuthUser,
    action: string,
    extra?: object,
  ) {
    await this.prisma.$transaction(async (tx) => {
      const n = await tx.maintenanceRequest.updateMany({
        where: { id, status: from },
        data: this.statusChange(from, to, actor),
      });
      if (!n.count)
        throw new ConflictException('สถานะของรายการเปลี่ยนไปแล้ว กรุณาโหลดใหม่');
      await this.emitStatusEvents(tx, id, to, actor);
    });
    await this.audit.record({
      actor: actor.username,
      action,
      entityType: 'request',
      entityId: id,
      detail: { from, to, ...extra },
    });
  }

  /** event ต่อเนื่องหลังเปลี่ยนสถานะ (เขียนใน transaction เดียวกัน) */
  private async emitStatusEvents(
    tx: Prisma.TransactionClient,
    id: string,
    to: RecordStatus,
    actor: AuthUser,
  ) {
    if (to === RecordStatus.PendingConfirmation)
      await this.outbox.add(tx, 'request.submitted', {
        requestId: id,
        actor: actor.username,
      });
    if (CLOSED_ROUND_STATUSES.includes(to))
      await this.outbox.add(tx, 'request.round-closed', { requestId: id });
  }

  private async getRow(id: string) {
    await this.autoConfirm.sweep();
    const r = await this.repo.findById(id);
    if (!r) throw new NotFoundException('ไม่พบรายการ');
    return r;
  }

  /** ผลตรวจ: { [รหัสหัวข้อ]: { status?, text?, checked?, otherText?, installed? } } ขนาดรวมไม่เกิน 100 KB */
  validateInspection(data: unknown): Prisma.InputJsonObject {
    const bad = () => new BadRequestException('ข้อมูลผลตรวจไม่ถูกต้อง');
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw bad();
    if (Buffer.byteLength(JSON.stringify(data)) > INSPECTION_MAX_BYTES)
      throw new BadRequestException('ข้อมูลผลตรวจใหญ่เกินไป');
    for (const [k, v] of Object.entries(data)) {
      if (
        !/^[A-Za-z0-9_]{1,50}$/.test(k) ||
        !v ||
        typeof v !== 'object' ||
        Array.isArray(v)
      )
        throw bad();
      for (const [vk, vv] of Object.entries(v)) {
        if (!INSPECTION_VALUE_KEYS.has(vk)) throw bad();
        if (
          vk === 'installed'
            ? typeof vv !== 'boolean'
            : vk === 'checked'
              ? !Array.isArray(vv) || vv.some((x) => typeof x !== 'string')
              : typeof vv !== 'string'
        )
          throw bad();
      }
    }
    return data as Prisma.InputJsonObject;
  }
}

/** ข้อมูลชุดรอบตรวจของรายการแรกในชุด (ไม่มีรอบ = ล้างค่า) */
export function seriesFields(
  date: Date,
  unit: RecurrenceUnit | null | undefined,
  interval: number | null | undefined,
): {
  recurrenceUnit: RecurrenceUnit | null;
  recurrenceInterval: number | null;
  seriesId: string | null;
  seriesSeq: number | null;
  seriesStart: Date | null;
  plannedDate: Date | null;
} {
  if (!unit)
    return {
      recurrenceUnit: null,
      recurrenceInterval: null,
      seriesId: null,
      seriesSeq: null,
      seriesStart: null,
      plannedDate: null,
    };
  return {
    recurrenceUnit: unit,
    recurrenceInterval: interval ?? 1,
    seriesId: randomUUID(),
    seriesSeq: 0,
    seriesStart: date,
    plannedDate: date,
  };
}
