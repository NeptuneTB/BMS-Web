/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวส่งงานจากกล่อง Outbox (ฐานข้อมูล) เข้าคิว — รับประกันว่างานไม่หายแม้ระบบล่มกลางทาง
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** อ่าน outbox_events ที่ยังไม่ส่ง -> ส่งเข้า BullMQ -> mark dispatched */
@Injectable()
export class OutboxDispatcherService {
  /** รอบการทำงาน 1 ครั้ง (เรียกตามช่วงเวลา) */
  async tick() {
    // TODO
  }

  /** ส่ง event เข้าคิวที่ตรงชนิด */
  async dispatch(event: unknown) {
    // TODO
  }
}
