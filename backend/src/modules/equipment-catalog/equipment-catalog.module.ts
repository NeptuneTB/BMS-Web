/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอก NestJS ว่าโมดูลนี้มี controller
 *   (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/equipment-catalog/equipment-catalog.controller.ts
 *   - modules/equipment-catalog/equipment-catalog.repository.ts
 *   - modules/equipment-catalog/equipment-catalog.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { EquipmentCatalogController } from './equipment-catalog.controller.ts';
import { EquipmentCatalogService } from './equipment-catalog.service.ts';
import { EquipmentCatalogRepository } from './equipment-catalog.repository.ts';

@Module({
  controllers: [EquipmentCatalogController],
  providers: [EquipmentCatalogService, EquipmentCatalogRepository],
  exports: [EquipmentCatalogService],
})
export class EquipmentCatalogModule {}
