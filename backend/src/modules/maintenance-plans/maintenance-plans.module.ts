/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "แผนบำรุงรักษา" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service
 *   (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/maintenance-plans/maintenance-plans.controller.ts
 *   - modules/maintenance-plans/maintenance-plans.repository.ts
 *   - modules/maintenance-plans/maintenance-plans.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { MaintenancePlansController } from './maintenance-plans.controller.ts';
import { MaintenancePlansService } from './maintenance-plans.service.ts';
import { MaintenancePlansRepository } from './maintenance-plans.repository.ts';

@Module({
  controllers: [MaintenancePlansController],
  providers: [MaintenancePlansService, MaintenancePlansRepository],
  exports: [MaintenancePlansService],
})
export class MaintenancePlansModule {}
