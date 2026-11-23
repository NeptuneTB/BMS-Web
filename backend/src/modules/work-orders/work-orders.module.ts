/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "งานซ่อม (Work Order)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ
 *   service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/work-orders/work-orders.controller.ts
 *   - modules/work-orders/work-orders.repository.ts
 *   - modules/work-orders/work-orders.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { WorkOrdersController } from './work-orders.controller.ts';
import { WorkOrdersService } from './work-orders.service.ts';
import { WorkOrdersRepository } from './work-orders.repository.ts';

@Module({
  controllers: [WorkOrdersController],
  providers: [WorkOrdersService, WorkOrdersRepository],
  exports: [WorkOrdersService],
})
export class WorkOrdersModule {}
