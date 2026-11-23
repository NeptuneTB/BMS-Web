/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "อุปกรณ์" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/equipment/dto/update-equipment.dto.ts
 *   - modules/equipment/equipment.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment/equipment.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { EquipmentService } from './equipment.service.ts';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.ts';

/** อุปกรณ์และหมวด */
@Controller('equipment')
export class EquipmentController {
  constructor(private readonly service: EquipmentService) {}

  /** หมวดอุปกรณ์ */
  @Get('categories')
  getCategories() {
    // TODO
  }

  /** โครงฟอร์มตรวจสอบ */
  @Get('forms/:formType')
  getInspectionForm(@Param('formType') formType: string) {
    // TODO
  }

  /** รายการอุปกรณ์ (?cat=ups) */
  @Get()
  findAll(@Query('cat') cat?: string) {
    // TODO
  }

  /** อุปกรณ์ 1 ตัว */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** ตัวเลือก Service */
  @Get(':id/services')
  getServiceOptions(@Param('id') id: string) {
    // TODO
  }

  /** แก้ไขรายละเอียดอุปกรณ์ */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEquipmentDto) {
    // TODO
  }
}
