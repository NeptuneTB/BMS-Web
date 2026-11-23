/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวส่งแจ้งเตือนเข้ากระดิ่งบนเว็บ และบันทึกว่าส่งแล้ว/อ่านแล้ว
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/notifications/notifications.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** ส่งแจ้งเตือนตามช่องทาง + บันทึก notification_logs */
@Injectable()
export class NotificationDeliveryService {
  /** ส่งตามช่องทาง (กระดิ่งบนเว็บเท่านั้น) */
  async deliver(notificationId: string) {
    // TODO
  }

  /** บันทึก delivery attempt */
  async logAttempt(notificationId: string, channel: string, ok: boolean, error?: string) {
    // TODO
  }

  /** อ่านแล้ว */
  async markRead(notificationId: string, userId: string) {
    // TODO
  }

  /** อ่านทั้งหมด */
  async markAllRead(userId: string) {
    // TODO
  }
}
