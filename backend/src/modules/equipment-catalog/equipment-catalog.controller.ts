/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — กำหนดว่า URL ไหน (เช่น
 *   GET / POST) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/equipment-catalog/dto/create-equipment-catalog.dto.ts
 *   - modules/equipment-catalog/dto/query-equipment-catalog.dto.ts
 *   - modules/equipment-catalog/dto/update-equipment-catalog.dto.ts
 *   - modules/equipment-catalog/equipment-catalog.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment-catalog/equipment-catalog.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { EquipmentCatalogService } from './equipment-catalog.service.ts';
import { CreateEquipmentCatalogDto } from './dto/create-equipment-catalog.dto.ts';
import { UpdateEquipmentCatalogDto } from './dto/update-equipment-catalog.dto.ts';
import { QueryEquipmentCatalogDto } from './dto/query-equipment-catalog.dto.ts';

/** Category / Type / Manufacturer / Model ของอุปกรณ์ — /equipment-catalog */
@Controller('equipment-catalog')
export class EquipmentCatalogController {
  constructor(private readonly service: EquipmentCatalogService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryEquipmentCatalogDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateEquipmentCatalogDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEquipmentCatalogDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
