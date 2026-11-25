import { Injectable } from '@nestjs/common';
import {
  OPEN_RECORD_STATUSES,
  RecordStatus,
} from '../../common/enums/record-status.enum.ts';
import {
  OPEN_WORK_ORDER_STATUSES,
  WorkOrderStatus,
} from '../../common/enums/work-order-status.enum.ts';
import { parseYmd, todayStr, ymd } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import { AutoConfirmService } from '../inspection-occurrences/auto-confirm.service.ts';

const DAY = 86400000;

/**
 * Dashboard (architecture 4.7): ภาพรวมงานตรวจ / รอบตรวจ / Work Order — อ่านจาก PostgreSQL ตรง ๆ ตอนเรียก
 * ช่วง "30 วันล่าสุด" นับจากวันที่ของรายการ (ไม่ใช่วันที่บันทึก)
 */
@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly autoConfirm: AutoConfirmService,
  ) {}

  async summary() {
    await this.autoConfirm.sweep();
    const today = parseYmd(todayStr());
    const in7 = new Date(today.getTime() + 7 * DAY);
    const ago30 = new Date(today.getTime() - 30 * DAY);
    const open = { in: OPEN_RECORD_STATUSES };

    const [
      byStatus,
      overdue,
      dueThisWeek,
      last30,
      pendingChanges,
      woByStatus,
      woOpenByPriority,
      woOverdue,
      devices,
      openByDevice,
      overdueByDevice,
      upcoming,
      overdueList,
    ] = await Promise.all([
      this.prisma.maintenanceRequest.groupBy({
        by: ['status'],
        _count: { _all: true },
      }),
      this.prisma.maintenanceRequest.count({
        where: { status: open, date: { lt: today } },
      }),
      this.prisma.maintenanceRequest.count({
        where: { status: open, date: { gte: today, lte: in7 } },
      }),
      this.prisma.maintenanceRequest.groupBy({
        by: ['status'],
        where: { date: { gte: ago30, lte: today } },
        _count: { _all: true },
      }),
      this.prisma.scheduleChangeRequest.count({ where: { status: 'PENDING' } }),
      this.prisma.workOrder.groupBy({ by: ['status'], _count: { _all: true } }),
      this.prisma.workOrder.groupBy({
        by: ['priority'],
        where: { status: { in: OPEN_WORK_ORDER_STATUSES } },
        _count: { _all: true },
      }),
      this.prisma.workOrder.count({
        where: {
          status: { in: OPEN_WORK_ORDER_STATUSES },
          dueDate: { lt: today },
        },
      }),
      this.prisma.equipment.findMany({ orderBy: [{ cat: 'asc' }, { sortOrder: 'asc' }] }),
      this.prisma.maintenanceRequest.groupBy({
        by: ['deviceId'],
        where: { status: open },
        _count: { _all: true },
      }),
      this.prisma.maintenanceRequest.groupBy({
        by: ['deviceId'],
        where: { status: open, date: { lt: today } },
        _count: { _all: true },
      }),
      this.prisma.maintenanceRequest.findMany({
        where: { status: open, date: { gte: today } },
        include: { device: true },
        orderBy: [{ date: 'asc' }],
        take: 10,
      }),
      this.prisma.maintenanceRequest.findMany({
        where: { status: open, date: { lt: today } },
        include: { device: true },
        orderBy: [{ date: 'asc' }],
        take: 10,
      }),
    ]);

    const count = <K extends string>(rows: { _count: { _all: number } }[], key: (r: never) => K) =>
      Object.fromEntries(rows.map((r) => [key(r as never), r._count._all])) as Record<K, number>;
    const statusCount = count(byStatus, (r: { status: string }) => r.status);
    const last30Count = count(last30, (r: { status: string }) => r.status);
    const total30 = Object.values(last30Count).reduce((a, b) => a + b, 0);
    const done30 =
      (last30Count[RecordStatus.Completed] ?? 0);
    const openDev = count(openByDevice, (r: { deviceId: string }) => r.deviceId);
    const overDev = count(overdueByDevice, (r: { deviceId: string }) => r.deviceId);

    // รายหมวด: จำนวนอุปกรณ์ / งานค้าง / เลยกำหนด
    const categories = new Map<string, { cat: string; devices: number; open: number; overdue: number }>();
    for (const d of devices) {
      const c = categories.get(d.cat) ?? { cat: d.cat, devices: 0, open: 0, overdue: 0 };
      c.devices++;
      c.open += openDev[d.id] ?? 0;
      c.overdue += overDev[d.id] ?? 0;
      categories.set(d.cat, c);
    }

    const item = (r: (typeof upcoming)[number]) => ({
      id: r.id,
      date: ymd(r.date),
      status: r.status,
      service: r.service,
      days: Math.round((r.date.getTime() - today.getTime()) / DAY),
      device: toDevice(r.device),
    });

    return {
      today: ymd(today),
      requests: {
        byStatus: statusCount,
        open: OPEN_RECORD_STATUSES.reduce((a, s) => a + (statusCount[s] ?? 0), 0),
        overdue,
        dueThisWeek,
        pendingConfirmation: statusCount[RecordStatus.PendingConfirmation] ?? 0,
        pendingScheduleChanges: pendingChanges,
        last30Days: {
          total: total30,
          byStatus: last30Count,
          /** % ของงานที่ถึงกำหนดใน 30 วันล่าสุด แล้ว เสร็จสิ้น (ไม่นับที่ยกเลิก / ข้ามรอบ) */
          completionRate: (() => {
            const base =
              total30 -
              (last30Count[RecordStatus.Cancelled] ?? 0) -
              (last30Count[RecordStatus.Skipped] ?? 0);
            return base > 0 ? Math.round((done30 / base) * 1000) / 10 : null;
          })(),
        },
      },
      workOrders: {
        byStatus: count(woByStatus, (r: { status: string }) => r.status),
        open: OPEN_WORK_ORDER_STATUSES.reduce(
          (a, s) =>
            a + (woByStatus.find((r) => r.status === s)?._count._all ?? 0),
          0,
        ),
        pendingCloseApproval:
          woByStatus.find((r) => r.status === WorkOrderStatus.PendingCloseApproval)
            ?._count._all ?? 0,
        overdue: woOverdue,
        openByPriority: count(woOpenByPriority, (r: { priority: string }) => r.priority),
      },
      categories: [...categories.values()],
      upcoming: upcoming.map(item),
      overdueList: overdueList.map(item),
    };
  }
}
