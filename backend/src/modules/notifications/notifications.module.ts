/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "การแจ้งเตือน (กระดิ่ง)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ
 *   service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/notifications/notification-delivery.service.ts
 *   - modules/notifications/notification-rules.service.ts
 *   - modules/notifications/notifications.controller.ts
 *   - modules/notifications/notifications.repository.ts
 *   - modules/notifications/notifications.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller.ts';
import { NotificationsService } from './notifications.service.ts';
import { NotificationsRepository } from './notifications.repository.ts';
import { NotificationRulesService } from './notification-rules.service.ts';
import { NotificationDeliveryService } from './notification-delivery.service.ts';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, NotificationsRepository, NotificationRulesService, NotificationDeliveryService],
  exports: [NotificationsService, NotificationRulesService, NotificationDeliveryService],
})
export class NotificationsModule {}
