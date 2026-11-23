/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "คิวงานเบื้องหลัง (Outbox)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ
 *   service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/outbox/outbox.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { OutboxService } from './outbox.service.ts';

@Module({
  providers: [OutboxService],
  exports: [OutboxService],
})
export class OutboxModule {}
