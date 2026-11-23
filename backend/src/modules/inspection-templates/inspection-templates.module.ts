/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "แม่แบบ Checklist" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service
 *   (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-templates/inspection-templates.controller.ts
 *   - modules/inspection-templates/inspection-templates.repository.ts
 *   - modules/inspection-templates/inspection-templates.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { InspectionTemplatesController } from './inspection-templates.controller.ts';
import { InspectionTemplatesService } from './inspection-templates.service.ts';
import { InspectionTemplatesRepository } from './inspection-templates.repository.ts';

@Module({
  controllers: [InspectionTemplatesController],
  providers: [InspectionTemplatesService, InspectionTemplatesRepository],
  exports: [InspectionTemplatesService],
})
export class InspectionTemplatesModule {}
