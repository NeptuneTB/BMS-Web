/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "อุปกรณ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน)
 *   อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/equipment/equipment.controller.ts
 *   - modules/equipment/equipment.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { EquipmentController } from './equipment.controller.ts';
import { EquipmentService } from './equipment.service.ts';

@Module({
  controllers: [EquipmentController],
  providers: [EquipmentService],
  exports: [EquipmentService],
})
export class EquipmentModule {}
