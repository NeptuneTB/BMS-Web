/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "รอบตรวจ / Request / ปฏิทิน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ
 *   service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-occurrences/calendar.controller.ts
 *   - modules/inspection-occurrences/calendar.service.ts
 *   - modules/inspection-occurrences/inspection-occurrences.controller.ts
 *   - modules/inspection-occurrences/inspection-occurrences.repository.ts
 *   - modules/inspection-occurrences/inspection-occurrences.service.ts
 *   - modules/inspection-occurrences/my-requests.controller.ts
 *   - modules/inspection-occurrences/records.controller.ts
 *   - modules/inspection-occurrences/records.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { InspectionOccurrencesController } from './inspection-occurrences.controller.ts';
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
import { InspectionOccurrencesRepository } from './inspection-occurrences.repository.ts';
// เดิมโมดูล records + calendar ตาม mockup (ADR-0002): Request / งานตรวจ / ปฏิทิน
import { RecordsController } from './records.controller.ts';
import { MyRequestsController } from './my-requests.controller.ts';
import { RecordsService } from './records.service.ts';
import { CalendarController } from './calendar.controller.ts';
import { CalendarService } from './calendar.service.ts';

@Module({
  controllers: [InspectionOccurrencesController, RecordsController, MyRequestsController, CalendarController],
  providers: [InspectionOccurrencesService, InspectionOccurrencesRepository, RecordsService, CalendarService],
  exports: [InspectionOccurrencesService, RecordsService],
})
export class InspectionOccurrencesModule {}
