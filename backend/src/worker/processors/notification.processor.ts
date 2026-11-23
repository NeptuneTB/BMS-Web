/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   งานเบื้องหลัง: สร้างแจ้งเตือนในกระดิ่ง (ใกล้ถึงกำหนด / เลยกำหนด / ผลตรวจไม่ผ่าน)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** ส่งแจ้งเตือนก่อน/ถึง/เกินกำหนด — queue: QUEUES.notifications */
@Injectable()
export class NotificationProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** ตรวจใน DB ว่าเคยส่งแล้วหรือยัง */
  async alreadySent(idempotencyKey: string) {
    // TODO
  }
}
