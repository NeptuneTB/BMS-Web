/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "การแจ้งเตือน (กระดิ่ง)" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/notifications/notifications.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/notifications/notifications.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Get, Query } from '@nestjs/common';
import { NotificationsService } from './notifications.service.ts';

/** กระดิ่งแจ้งเตือน */
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  /** แจ้งเตือนของอุปกรณ์ที่เลือก / ทั้งหมวด */
  @Get()
  list(@Query('deviceId') deviceId?: string, @Query('cat') cat?: string) {
    // TODO
  }
}
