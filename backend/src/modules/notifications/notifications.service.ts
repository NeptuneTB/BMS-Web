import { Injectable, NotFoundException } from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { ymd } from '../../common/utils/date.util.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { toDevice } from '../equipment/equipment.repository.ts';
import { NotificationGeneratorService } from './notification-generator.service.ts';

/** แสดงในกระดิ่งกี่รายการล่าสุด */
const LIST_LIMIT = 50;

/** กระดิ่งแจ้งเตือนของผู้ใช้ (ตาราง notifications — สร้างโดย Worker ตามกฎแจ้งเตือน) */
@Injectable()
export class NotificationsService {
  private lastCleanup = 0;

  constructor(
    private readonly prisma: PrismaService,
    private readonly generator: NotificationGeneratorService,
  ) {}

  async list(user: AuthUser) {
    // ล้างแจ้งเตือนที่ล้าสมัย (งานยืนยันแล้ว / เลื่อนวันแล้ว) ทันที ไม่ต้องรอ Worker — เว้นอย่างน้อย 30 วินาที
    if (Date.now() - this.lastCleanup > 30_000) {
      this.lastCleanup = Date.now();
      await this.generator.cleanup().catch(() => undefined);
    }
    const [rows, unread] = await Promise.all([
      this.prisma.notification.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
        take: LIST_LIMIT,
        include: {
          request: { include: { device: true } },
          workOrder: { select: { id: true, code: true } },
        },
      }),
      this.prisma.notification.count({
        where: { userId: user.id, readAt: null },
      }),
    ]);
    return {
      unread,
      items: rows.map((n) => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        createdAt: n.createdAt.getTime(),
        readAt: n.readAt?.getTime() ?? null,
        request: n.request
          ? {
              id: n.request.id,
              date: ymd(n.request.date),
              status: n.request.status,
              device: toDevice(n.request.device),
            }
          : null,
        workOrder: n.workOrder,
      })),
    };
  }

  async markRead(id: string, user: AuthUser) {
    const r = await this.prisma.notification.updateMany({
      where: { id, userId: user.id, readAt: null },
      data: { readAt: new Date() },
    });
    if (!r.count) {
      const exists = await this.prisma.notification.count({
        where: { id, userId: user.id },
      });
      if (!exists) throw new NotFoundException('ไม่พบการแจ้งเตือน');
    }
  }

  async markAllRead(user: AuthUser) {
    await this.prisma.notification.updateMany({
      where: { userId: user.id, readAt: null },
      data: { readAt: new Date() },
    });
  }
}
