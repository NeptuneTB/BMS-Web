import { Injectable, Logger } from '@nestjs/common';
import type { NotificationType } from '../../common/enums/notification-type.enum.ts';
import { OPEN_RECORD_STATUSES } from '../../common/enums/record-status.enum.ts';
import type { Role } from '../../common/enums/role.enum.ts';
import { parseYmd, todayStr, ymd } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import type { Equipment, Prisma } from '../../generated/prisma/client.ts';
import type { OutboxPayloads } from '../outbox/outbox.events.ts';
import { NotificationRulesService } from './notification-rules.service.ts';

/** ลบแจ้งเตือนที่อ่านแล้วเมื่อเก่ากว่ากี่วัน */
const KEEP_READ_DAYS = 90;

const devLabel = (d: Pick<Equipment, 'name' | 'tag'>) =>
  d.tag ? `${d.name} (${d.tag})` : d.name;
/** วันที่แบบเดียวกับหน้าเว็บ: DD-MM-YYYY */
const thDate = (d: Date) => ymd(d).split('-').reverse().join('-');

type NewNotification = Omit<
  Prisma.NotificationCreateManyInput,
  'userId' | 'type'
>;

/**
 * สร้างแจ้งเตือนในกระดิ่งตามกฎ (notification_rules) — ทำงานใน Worker
 * - จาก event (outbox): ส่งงาน / คำขอเลื่อน-ข้ามรอบ / Work Order — dedupe ด้วย id ของ event (ทำซ้ำได้ไม่เกิดซ้ำ)
 * - จากการตรวจตามเวลา (scanDue): ใกล้ถึงกำหนด / เลยกำหนด — dedupe ด้วย รายการ + วันที่ + ช่วงวัน
 */
@Injectable()
export class NotificationGeneratorService {
  private readonly logger = new Logger('Notifications');

  constructor(
    private readonly prisma: PrismaService,
    private readonly rules: NotificationRulesService,
  ) {}

  /* ---------- จาก event ---------- */

  async onRequestSubmitted(
    eventId: string,
    p: OutboxPayloads['request.submitted'],
  ) {
    const r = await this.prisma.maintenanceRequest.findUnique({
      where: { id: p.requestId },
      include: { device: true },
    });
    if (!r || r.status !== 'PENDING_CONFIRMATION') return 0;
    return this.toRoles('PENDING_CONFIRMATION', {
      title: `รอการยืนยัน: ${devLabel(r.device)}`,
      body: `${thDate(r.date)} · ${r.service || 'Request'} — ส่งงานโดย ${p.actor}`,
      requestId: r.id,
      dedupeKey: `evt:${eventId}`,
    });
  }

  async onScheduleChange(
    eventId: string,
    changeId: string,
    phase: 'requested' | 'reviewed',
  ) {
    const c = await this.prisma.scheduleChangeRequest.findUnique({
      where: { id: changeId },
      include: { request: { include: { device: true } } },
    });
    if (!c) return 0;
    const what = c.type === 'POSTPONE' ? 'เลื่อนรอบ' : 'ข้ามรอบ';
    const when =
      c.type === 'POSTPONE'
        ? `${thDate(c.fromDate)} → ${thDate(c.toDate!)}`
        : thDate(c.fromDate);
    const base = {
      requestId: c.requestId,
      dedupeKey: `evt:${eventId}`,
    };
    if (phase === 'requested')
      return this.toRoles('SCHEDULE_CHANGE_REQUESTED', {
        ...base,
        title: `ขอ${what}: ${devLabel(c.request.device)}`,
        body: `${when} — ${c.reason}`,
      });
    const ok = c.status === 'APPROVED';
    return this.toUsers('SCHEDULE_CHANGE_REVIEWED', [c.requestedById], {
      ...base,
      title: `${ok ? 'อนุมัติ' : 'ไม่อนุมัติ'}คำขอ${what}: ${devLabel(c.request.device)}`,
      body: `${when}${c.reviewNote ? ` — ${c.reviewNote}` : ''} (โดย ${c.reviewedBy})`,
    });
  }

  async onWorkOrder(
    eventId: string,
    workOrderId: string,
    kind: 'assigned' | 'close-requested' | 'reviewed',
    result?: OutboxPayloads['work-order.reviewed']['result'],
  ) {
    const w = await this.prisma.workOrder.findUnique({
      where: { id: workOrderId },
      include: { equipment: true },
    });
    if (!w) return 0;
    const base = {
      workOrderId: w.id,
      dedupeKey: `evt:${eventId}`,
      body: `${devLabel(w.equipment)} — ${w.title}`,
    };
    if (kind === 'assigned')
      return w.assignedToId
        ? this.toUsers('WORK_ORDER_ASSIGNED', [w.assignedToId], {
            ...base,
            title: `ได้รับมอบหมาย ${w.code}`,
          })
        : 0;
    if (kind === 'close-requested')
      return this.toRoles('WORK_ORDER_CLOSE_REQUESTED', {
        ...base,
        title: `${w.code} ขอปิดงาน — รออนุมัติ`,
      });
    const label =
      result === 'CLOSED'
        ? 'ปิดงานแล้ว'
        : result === 'REJECTED'
          ? 'ถูกส่งกลับแก้ไข'
          : 'ถูกยกเลิก';
    return this.toUsers(
      'WORK_ORDER_REVIEWED',
      [w.assignedToId, w.createdById].filter((x): x is string => !!x),
      { ...base, title: `${w.code} ${label}` },
    );
  }

  /* ---------- ตรวจตามเวลา (Worker ทุก 15 นาที) ---------- */

  /** ใกล้ถึงกำหนด / เลยกำหนด + ล้างแจ้งเตือนที่ไม่ตรงกับสถานะปัจจุบัน — คืนจำนวนที่สร้าง */
  async scanDue(now = new Date()) {
    await this.cleanup();
    const [due, overdue] = await Promise.all([
      this.rules.get('DUE_SOON'),
      this.rules.get('OVERDUE'),
    ]);
    const dueOn = !!due?.enabled && due.daysBefore.length > 0;
    const overOn = !!overdue?.enabled;
    if (!dueOn && !overOn) return 0;
    const today = parseYmd(todayStr(now));
    const maxDays = dueOn ? Math.max(...due.daysBefore) : -1;
    const rows = await this.prisma.maintenanceRequest.findMany({
      where: {
        status: { in: OPEN_RECORD_STATUSES },
        date: {
          ...(overOn ? {} : { gte: today }),
          lte: new Date(today.getTime() + Math.max(maxDays, 0) * 86400000),
        },
      },
      include: { device: true },
    });
    const thresholds = dueOn ? [...due.daysBefore].sort((a, b) => a - b) : [];
    let created = 0;
    for (const r of rows) {
      const days = Math.round((r.date.getTime() - today.getTime()) / 86400000);
      const label = devLabel(r.device);
      if (days < 0 && overOn) {
        created += await this.toRoles(
          'OVERDUE',
          {
            requestId: r.id,
            title: `เลยกำหนดตรวจ: ${label}`,
            body: `${thDate(r.date)} · ${r.service || 'Request'} (เลยมา ${-days} วัน)`,
            dedupeKey: `overdue:${r.id}:${ymd(r.date)}`,
          },
          overdue.recipientRoles,
        );
      } else if (days >= 0 && dueOn) {
        // ช่วงที่ตรง = จำนวนวันที่น้อยที่สุดที่ยังไม่น้อยกว่าวันที่เหลือ (เตือนครั้งเดียวต่อช่วง)
        const bucket = thresholds.find((t) => t >= days);
        if (bucket === undefined) continue;
        created += await this.toRoles(
          'DUE_SOON',
          {
            requestId: r.id,
            title: `${days === 0 ? 'ถึงกำหนดตรวจวันนี้' : `อีก ${days} วันถึงกำหนดตรวจ`}: ${label}`,
            body: `${thDate(r.date)} · ${r.service || 'Request'}`,
            dedupeKey: `due:${r.id}:${ymd(r.date)}:${bucket}`,
          },
          due.recipientRoles,
        );
      }
    }
    if (created) this.logger.log(`สร้างแจ้งเตือนตามกำหนด ${created} รายการ`);
    return created;
  }

  /** ลบแจ้งเตือนที่ล้าสมัย: งานปิดแล้ว / เลื่อนวันแล้ว / ไม่ได้รอการยืนยันแล้ว / อ่านแล้วนานเกิน 90 วัน */
  async cleanup() {
    await this.prisma.$executeRaw`
      DELETE FROM notifications n
       USING maintenance_requests r
       WHERE n.request_id = r.id
         AND n.read_at IS NULL
         AND (
           (n.type IN ('DUE_SOON', 'OVERDUE')
             AND (r.status NOT IN ('PENDING', 'IN_PROGRESS')
                  OR position(to_char(r.date, 'YYYY-MM-DD') IN n.dedupe_key) = 0))
           OR (n.type = 'PENDING_CONFIRMATION' AND r.status <> 'PENDING_CONFIRMATION')
         )`;
    await this.prisma.notification.deleteMany({
      where: {
        readAt: { lt: new Date(Date.now() - KEEP_READ_DAYS * 86400000) },
      },
    });
  }

  /* ---------- ตัวช่วย ---------- */

  /** ส่งถึงทุกบัญชีที่ใช้งานอยู่ในบทบาทที่กฎกำหนด */
  private async toRoles(
    type: NotificationType,
    n: NewNotification,
    roles?: Role[],
  ) {
    const rule = await this.rules.get(type);
    if (!rule?.enabled) return 0;
    const targets = roles ?? rule.recipientRoles;
    if (!targets.length) return 0;
    const users = await this.prisma.user.findMany({
      where: { active: true, role: { in: targets } },
      select: { id: true },
    });
    return this.insert(
      type,
      users.map((u) => u.id),
      n,
    );
  }

  /** ส่งถึงบัญชีที่ระบุ (ผู้ยื่นคำขอ / ผู้รับมอบหมาย) */
  private async toUsers(type: NotificationType, ids: string[], n: NewNotification) {
    const rule = await this.rules.get(type);
    if (!rule?.enabled || !ids.length) return 0;
    const users = await this.prisma.user.findMany({
      where: { id: { in: [...new Set(ids)] }, active: true },
      select: { id: true },
    });
    return this.insert(
      type,
      users.map((u) => u.id),
      n,
    );
  }

  private async insert(type: NotificationType, userIds: string[], n: NewNotification) {
    if (!userIds.length) return 0;
    // ใกล้ถึงกำหนด: เก็บแค่ข้อความล่าสุดต่อรายการ (ลบช่วงก่อนหน้าที่ยังไม่อ่าน)
    if ((type === 'DUE_SOON' || type === 'OVERDUE') && n.requestId)
      await this.prisma.notification.deleteMany({
        where: {
          userId: { in: userIds },
          requestId: n.requestId,
          type: 'DUE_SOON',
          dedupeKey: { not: n.dedupeKey },
          readAt: null,
        },
      });
    const r = await this.prisma.notification.createMany({
      data: userIds.map((userId) => ({ ...n, userId, type })),
      skipDuplicates: true,
    });
    return r.count;
  }
}
