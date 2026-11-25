import { Injectable } from '@nestjs/common';
import { isAdminRole, type AuthUser } from '../../common/auth/auth-user.ts';
import { RecordStatus } from '../../common/enums/record-status.enum.ts';
import { parseYmd, todayStr, ymd } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import { AutoConfirmService } from '../inspection-occurrences/auto-confirm.service.ts';
import type { NotificationItem } from '../inspection-occurrences/entities/record.entity.ts';

/** แจ้งเตือนล่วงหน้ากี่วัน */
const AHEAD_DAYS = 30;

/**
 * กระดิ่งแจ้งเตือน (แจ้งเตือนบนเว็บเท่านั้น — ไม่มีอีเมล)
 * คำนวณจากรายการ Request ตอนเรียก (ยังไม่มีตาราง notifications — กฎแจ้งเตือนแบบตั้งค่าได้ยังไม่ยืนยัน):
 * - งานที่ยังไม่เสร็จ (รอดำเนินการ / กำลังดำเนินการ) ภายใน 30 วันข้างหน้า หรือเลยกำหนดแล้ว
 * - งาน รอการยืนยัน — เห็นเฉพาะ Admin / Super Admin และขึ้นก่อนรายการอื่น
 */
@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly autoConfirm: AutoConfirmService,
  ) {}

  async list(user: AuthUser): Promise<NotificationItem[]> {
    await this.autoConfirm.sweep();
    const today = parseYmd(todayStr());
    const until = new Date(today.getTime() + AHEAD_DAYS * 86400000);
    const admin = isAdminRole(user.role);
    const rows = await this.prisma.maintenanceRequest.findMany({
      where: {
        OR: [
          {
            status: { in: [RecordStatus.Pending, RecordStatus.InProgress] },
            date: { lte: until },
          },
          ...(admin ? [{ status: RecordStatus.PendingConfirmation }] : []),
        ],
      },
      include: { device: true },
      orderBy: [{ date: 'asc' }, { createdAt: 'asc' }],
    });
    const review: NotificationItem[] = [];
    const out: NotificationItem[] = [];
    for (const r of rows) {
      const item: NotificationItem = {
        recordId: r.id,
        date: ymd(r.date),
        diff: Math.round((r.date.getTime() - today.getTime()) / 86400000),
        status: r.status,
        service: r.service,
        device: toDevice(r.device),
      };
      (r.status === RecordStatus.PendingConfirmation ? review : out).push(item);
    }
    return [...review, ...out];
  }
}
