/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "การแจ้งเตือน (กระดิ่ง)" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก)
 *   แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/notifications/notifications.controller.ts
 *   - modules/notifications/notifications.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** กระดิ่งแจ้งเตือน */
@Injectable()
export class NotificationsService {
  /** งานภายใน 30 วัน หรือเลยกำหนดแต่ยังไม่เสร็จ ตามขอบเขตที่เลือก */
  async list(filter: { deviceId?: string; cat?: string }) {
    // TODO
  }
}
