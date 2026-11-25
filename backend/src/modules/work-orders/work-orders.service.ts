import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { can, type AuthUser } from '../../common/auth/auth-user.ts';
import {
  OPEN_WORK_ORDER_STATUSES,
  WorkOrderStatus,
} from '../../common/enums/work-order-status.enum.ts';
import { isYmd, parseYmd, todayStr } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { Prisma } from '../../generated/prisma/client.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { OutboxService } from '../outbox/outbox.service.ts';
import { PermissionsService } from '../roles-permissions/permissions.service.ts';
import type {
  CreateWorkOrderDto,
  UpdateWorkOrderDto,
  WorkOrderFilterDto,
} from './dto/work-order.dto.ts';
import { WORK_ORDER_STATUSES } from './dto/work-order.dto.ts';
import {
  LIST_INCLUDE,
  PERSON,
  toEvent,
  toWorkOrder,
  type WorkOrderRow,
} from './work-order.mapper.ts';

type Status = WorkOrderStatus;
const S = WorkOrderStatus;

/** การเปลี่ยนสถานะที่อนุญาต (docs/database/state-diagrams.md) — who: work = ผู้รับมอบหมาย, manage = ผู้มีสิทธิ์จัดการ */
const ACTIONS = {
  start: {
    from: [S.Open, S.Assigned, S.OnHold],
    to: S.InProgress,
    who: 'work',
  },
  hold: { from: [S.InProgress], to: S.OnHold, who: 'work' },
  'request-close': {
    from: [S.InProgress],
    to: S.PendingCloseApproval,
    who: 'work',
  },
  'approve-close': {
    from: [S.PendingCloseApproval],
    to: S.Closed,
    who: 'manage',
  },
  'reject-close': {
    from: [S.PendingCloseApproval],
    to: S.InProgress,
    who: 'manage',
  },
  close: {
    from: [S.Open, S.Assigned, S.InProgress, S.OnHold, S.PendingCloseApproval],
    to: S.Closed,
    who: 'manage',
  },
  cancel: {
    from: [S.Open, S.Assigned, S.InProgress, S.OnHold, S.PendingCloseApproval],
    to: S.Cancelled,
    who: 'manage',
  },
} as const satisfies Record<
  string,
  { from: Status[]; to: Status; who: 'work' | 'manage' }
>;
export type WorkOrderAction = keyof typeof ACTIONS;

const ACTION_LABEL: Record<WorkOrderAction, string> = {
  start: 'เริ่มงาน',
  hold: 'พักงาน',
  'request-close': 'ขอปิดงาน',
  'approve-close': 'อนุมัติปิดงาน',
  'reject-close': 'ส่งกลับแก้ไข',
  close: 'ปิดงาน',
  cancel: 'ยกเลิก',
};

/**
 * Work Order (ใบสั่งงานซ่อม): เปิดงาน → มอบหมาย → ทำงาน → ขอปิดงาน → Admin อนุมัติปิด
 * ทุกการเปลี่ยนแปลงเก็บใน work_order_events (ประวัติการซ่อม) + audit log, แจ้งเตือนผ่าน outbox
 */
@Injectable()
export class WorkOrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService,
    private readonly audit: AuditLogsService,
    private readonly perms: PermissionsService,
  ) {}

  /* ---------- อ่าน ---------- */

  async findAll(f: WorkOrderFilterDto, user: AuthUser) {
    const statuses = (f.status ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (statuses.some((s) => !WORK_ORDER_STATUSES.includes(s as Status)))
      throw new BadRequestException('สถานะไม่ถูกต้อง');
    const where: Prisma.WorkOrderWhereInput = {
      ...(statuses.length ? { status: { in: statuses as Status[] } } : {}),
      ...(f.equipmentId ? { equipmentId: f.equipmentId } : {}),
      ...(f.requestId ? { requestId: f.requestId } : {}),
      ...(f.assignedTo
        ? { assignedToId: f.assignedTo === 'me' ? user.id : f.assignedTo }
        : {}),
      ...(f.q
        ? {
            OR: [
              { code: { contains: f.q, mode: 'insensitive' } },
              { title: { contains: f.q, mode: 'insensitive' } },
              { equipment: { name: { contains: f.q, mode: 'insensitive' } } },
            ],
          }
        : {}),
    };
    const rows = await this.prisma.workOrder.findMany({
      where,
      include: LIST_INCLUDE,
      orderBy: [{ createdAt: 'desc' }],
      take: 500,
    });
    return rows.map(toWorkOrder);
  }

  /** รายละเอียด + ประวัติ + ไฟล์แนบ */
  async findOne(id: string) {
    const w = await this.prisma.workOrder.findUnique({
      where: { id },
      include: {
        ...LIST_INCLUDE,
        events: { orderBy: { createdAt: 'asc' } },
        attachments: { orderBy: { createdAt: 'asc' } },
        request: { select: { id: true, date: true, status: true } },
      },
    });
    if (!w) throw new NotFoundException('ไม่พบ Work Order');
    const att = (kind: 'IMAGE' | 'FILE') =>
      w.attachments
        .filter((a) => a.kind === kind)
        .map((a) => ({
          id: a.id,
          name: a.originalName,
          mime: a.mimeType,
          size: a.sizeBytes,
        }));
    return {
      ...toWorkOrder(w),
      request: w.request
        ? {
            id: w.request.id,
            date: w.request.date.toISOString().slice(0, 10),
            status: w.request.status,
          }
        : null,
      events: w.events.map(toEvent),
      images: att('IMAGE'),
      files: att('FILE'),
    };
  }

  /** ผู้ที่มอบหมายงานให้ได้ (บัญชีที่ใช้งานอยู่ และบทบาทมีสิทธิ์ทำงานตาม Work Order) */
  async assignees() {
    const matrix = await this.perms.matrix();
    const roles = [...matrix]
      .filter(([, p]) => p.includes('workOrders.work'))
      .map(([r]) => r);
    const users = await this.prisma.user.findMany({
      where: { active: true, role: { in: roles } },
      select: { ...PERSON.select, role: true },
      orderBy: [{ role: 'asc' }, { username: 'asc' }],
    });
    return users.map((u) => ({
      id: u.id,
      username: u.username,
      role: u.role,
      name: `${u.firstName} ${u.lastName}`.trim() || u.username,
    }));
  }

  /* ---------- สร้าง / แก้ไข ---------- */

  async create(dto: CreateWorkOrderDto, actor: AuthUser) {
    const eq = await this.prisma.equipment.findUnique({
      where: { id: dto.equipmentId },
    });
    if (!eq) throw new BadRequestException('ไม่พบอุปกรณ์');
    if (dto.requestId) {
      const r = await this.prisma.maintenanceRequest.findUnique({
        where: { id: dto.requestId },
        select: { deviceId: true },
      });
      if (!r) throw new BadRequestException('ไม่พบ Request');
      if (r.deviceId !== dto.equipmentId)
        throw new BadRequestException('Request ไม่ใช่ของอุปกรณ์นี้');
    }
    if (dto.dueDate && !isYmd(dto.dueDate))
      throw new BadRequestException('กำหนดเสร็จไม่ถูกต้อง');
    if (dto.assignedToId) {
      if (!can(actor, 'workOrders.manage'))
        throw new ForbiddenException('มอบหมายงานได้เฉพาะผู้มีสิทธิ์จัดการ Work Order');
      await this.assertAssignee(dto.assignedToId);
    }

    // เลขที่ WO-ปี-ลำดับ: ชนกันเมื่อสร้างพร้อมกัน → ลองใหม่
    for (let attempt = 0; ; attempt++) {
      try {
        const w = await this.prisma.$transaction(async (tx) => {
          const code = await this.nextCode(tx);
          const created = await tx.workOrder.create({
            data: {
              code,
              equipmentId: dto.equipmentId,
              requestId: dto.requestId ?? null,
              title: dto.title,
              description: dto.description ?? '',
              priority: dto.priority ?? 'MEDIUM',
              dueDate: dto.dueDate ? parseYmd(dto.dueDate) : null,
              status: dto.assignedToId ? S.Assigned : S.Open,
              assignedToId: dto.assignedToId ?? null,
              createdById: actor.id,
            },
          });
          await tx.workOrderEvent.create({
            data: {
              workOrderId: created.id,
              actor: actor.username,
              action: 'created',
              toStatus: created.status,
              note: dto.description ?? '',
            },
          });
          if (dto.assignedToId && dto.assignedToId !== actor.id)
            await this.outbox.add(tx, 'work-order.assigned', {
              workOrderId: created.id,
              assignedToId: dto.assignedToId,
            });
          return created;
        });
        await this.audit.record({
          actor: actor.username,
          action: 'work-order.create',
          entityType: 'work-order',
          entityId: w.id,
          detail: { code: w.code, equipmentId: w.equipmentId },
        });
        return { id: w.id, code: w.code };
      } catch (e) {
        if (
          attempt < 5 &&
          e instanceof Prisma.PrismaClientKnownRequestError &&
          e.code === 'P2002'
        )
          continue;
        throw e;
      }
    }
  }

  /** แก้หัวข้อ / รายละเอียด / ความเร่งด่วน / กำหนดเสร็จ — ผู้มีสิทธิ์จัดการ หรือผู้เปิดงานขณะยังไม่มีคนรับ */
  async update(id: string, dto: UpdateWorkOrderDto, actor: AuthUser) {
    const w = await this.getRow(id);
    if (
      !can(actor, 'workOrders.manage') &&
      !(w.createdById === actor.id && w.status === S.Open)
    )
      throw new ForbiddenException('แก้ไข Work Order ได้เฉพาะ Admin หรือผู้เปิดงาน (ก่อนมอบหมาย)');
    if (!OPEN_WORK_ORDER_STATUSES.includes(w.status))
      throw new ConflictException('Work Order ที่ปิด / ยกเลิกแล้ว แก้ไขไม่ได้');
    if (dto.dueDate && !isYmd(dto.dueDate))
      throw new BadRequestException('กำหนดเสร็จไม่ถูกต้อง');
    await this.prisma.$transaction([
      this.prisma.workOrder.update({
        where: { id },
        data: {
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.description !== undefined
            ? { description: dto.description }
            : {}),
          ...(dto.priority !== undefined ? { priority: dto.priority } : {}),
          ...(dto.dueDate !== undefined
            ? { dueDate: dto.dueDate ? parseYmd(dto.dueDate) : null }
            : {}),
        },
      }),
      this.prisma.workOrderEvent.create({
        data: {
          workOrderId: id,
          actor: actor.username,
          action: 'updated',
          note: `แก้ไข: ${Object.keys(dto).join(', ')}`,
        },
      }),
    ]);
    await this.audit.record({
      actor: actor.username,
      action: 'work-order.update',
      entityType: 'work-order',
      entityId: id,
      detail: { changes: Object.keys(dto) },
    });
  }

  /** มอบหมาย / เปลี่ยนผู้รับผิดชอบ (OPEN → ASSIGNED, สถานะอื่นคงเดิม) */
  async assign(id: string, assignedToId: string, actor: AuthUser) {
    const w = await this.getRow(id);
    if (!OPEN_WORK_ORDER_STATUSES.includes(w.status))
      throw new ConflictException('Work Order ที่ปิด / ยกเลิกแล้ว มอบหมายไม่ได้');
    if (w.status === S.PendingCloseApproval)
      throw new ConflictException('งานรออนุมัติปิดอยู่ — อนุมัติหรือส่งกลับก่อน');
    const u = await this.assertAssignee(assignedToId);
    const to = w.status === S.Open ? S.Assigned : w.status;
    await this.prisma.$transaction(async (tx) => {
      const n = await tx.workOrder.updateMany({
        where: { id, status: w.status },
        data: { assignedToId, status: to },
      });
      if (!n.count)
        throw new ConflictException('สถานะของ Work Order เปลี่ยนไปแล้ว กรุณาโหลดใหม่');
      await tx.workOrderEvent.create({
        data: {
          workOrderId: id,
          actor: actor.username,
          action: 'assigned',
          fromStatus: w.status,
          toStatus: to,
          note: `มอบหมายให้ ${u.username}`,
        },
      });
      if (assignedToId !== actor.id)
        await this.outbox.add(tx, 'work-order.assigned', {
          workOrderId: id,
          assignedToId,
        });
    });
    await this.audit.record({
      actor: actor.username,
      action: 'work-order.assign',
      entityType: 'work-order',
      entityId: id,
      detail: { assignedTo: u.username },
    });
  }

  /** เปลี่ยนสถานะตามตาราง ACTIONS */
  async act(
    id: string,
    action: WorkOrderAction,
    input: { note?: string; repairNotes?: string },
    actor: AuthUser,
  ) {
    const rule = ACTIONS[action];
    const w = await this.getRow(id);
    const manager = can(actor, 'workOrders.manage');
    // เริ่มงานที่ยังไม่มีคนรับ = รับงานเอง (ต้องมีสิทธิ์ทำงานตาม Work Order)
    const selfAssign =
      action === 'start' && !w.assignedToId && can(actor, 'workOrders.work');
    if (rule.who === 'manage' && !manager)
      throw new ForbiddenException(`${ACTION_LABEL[action]}ได้เฉพาะผู้มีสิทธิ์จัดการ Work Order`);
    if (
      rule.who === 'work' &&
      !manager &&
      !selfAssign &&
      w.assignedToId !== actor.id
    )
      throw new ForbiddenException(`${ACTION_LABEL[action]}ได้เฉพาะผู้รับมอบหมาย`);
    if (!(rule.from as readonly Status[]).includes(w.status))
      throw new ConflictException(
        `${ACTION_LABEL[action]}ไม่ได้ในสถานะปัจจุบัน (${w.status})`,
      );
    if ((action === 'hold' || action === 'cancel' || action === 'reject-close') && !input.note)
      throw new BadRequestException('กรุณาระบุเหตุผล');
    if ((action === 'request-close' || action === 'close') && !input.repairNotes && !w.repairNotes)
      throw new BadRequestException('กรุณากรอกผลการซ่อม');

    const closing = rule.to === S.Closed;
    await this.prisma.$transaction(async (tx) => {
      const n = await tx.workOrder.updateMany({
        where: { id, status: w.status },
        data: {
          status: rule.to,
          ...(selfAssign ? { assignedToId: actor.id } : {}),
          ...(input.repairNotes ? { repairNotes: input.repairNotes } : {}),
          ...(closing
            ? { closedBy: actor.username, closedAt: new Date() }
            : {}),
        },
      });
      if (!n.count)
        throw new ConflictException('สถานะของ Work Order เปลี่ยนไปแล้ว กรุณาโหลดใหม่');
      await tx.workOrderEvent.create({
        data: {
          workOrderId: id,
          actor: actor.username,
          action,
          fromStatus: w.status,
          toStatus: rule.to,
          note: input.repairNotes ?? input.note ?? '',
        },
      });
      if (action === 'request-close')
        await this.outbox.add(tx, 'work-order.close-requested', {
          workOrderId: id,
        });
      if (action === 'approve-close' || action === 'close')
        await this.outbox.add(tx, 'work-order.reviewed', {
          workOrderId: id,
          result: 'CLOSED',
        });
      if (action === 'reject-close')
        await this.outbox.add(tx, 'work-order.reviewed', {
          workOrderId: id,
          result: 'REJECTED',
        });
      if (action === 'cancel')
        await this.outbox.add(tx, 'work-order.reviewed', {
          workOrderId: id,
          result: 'CANCELLED',
        });
    });
    await this.audit.record({
      actor: actor.username,
      action: `work-order.${action}`,
      entityType: 'work-order',
      entityId: id,
      detail: { from: w.status, to: rule.to },
    });
  }

  /** บันทึกความคืบหน้า (ไม่เปลี่ยนสถานะ) — ผู้รับมอบหมาย ผู้เปิดงาน หรือผู้มีสิทธิ์จัดการ */
  async comment(id: string, note: string, actor: AuthUser) {
    if (!note) throw new BadRequestException('กรุณากรอกข้อความ');
    const w = await this.getRow(id);
    if (
      !can(actor, 'workOrders.manage') &&
      w.assignedToId !== actor.id &&
      w.createdById !== actor.id
    )
      throw new ForbiddenException('บันทึกได้เฉพาะผู้รับมอบหมาย ผู้เปิดงาน หรือ Admin');
    await this.prisma.workOrderEvent.create({
      data: { workOrderId: id, actor: actor.username, action: 'comment', note },
    });
  }

  /* ---------- ตัวช่วย ---------- */

  private async getRow(id: string) {
    const w = await this.prisma.workOrder.findUnique({ where: { id } });
    if (!w) throw new NotFoundException('ไม่พบ Work Order');
    return w;
  }

  /** ผู้รับมอบหมายต้องเป็นบัญชีที่ใช้งานอยู่ และบทบาทมีสิทธิ์ทำงานตาม Work Order */
  private async assertAssignee(userId: string) {
    const u = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!u || !u.active) throw new BadRequestException('ไม่พบบัญชีผู้รับมอบหมาย');
    if (!(await this.perms.forRole(u.role)).includes('workOrders.work'))
      throw new BadRequestException('บัญชีนี้ไม่มีสิทธิ์รับงานซ่อม');
    return u;
  }

  /** เลขที่ถัดไปของปีนี้ (เวลาไทย) เช่น WO-2026-0007 */
  private async nextCode(tx: Prisma.TransactionClient) {
    const prefix = `WO-${todayStr().slice(0, 4)}-`;
    const last = await tx.workOrder.findFirst({
      where: { code: { startsWith: prefix } },
      orderBy: { code: 'desc' },
      select: { code: true },
    });
    const n = last ? Number(last.code.slice(prefix.length)) + 1 : 1;
    return prefix + String(n).padStart(4, '0');
  }
}

export type WorkOrderDto = ReturnType<typeof toWorkOrder>;
export type { WorkOrderRow };
