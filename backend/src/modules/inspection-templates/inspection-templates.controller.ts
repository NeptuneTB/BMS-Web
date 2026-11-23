/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "แม่แบบ Checklist" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-templates/dto/create-inspection-templates.dto.ts
 *   - modules/inspection-templates/dto/query-inspection-templates.dto.ts
 *   - modules/inspection-templates/dto/update-inspection-templates.dto.ts
 *   - modules/inspection-templates/inspection-templates.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-templates/inspection-templates.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { InspectionTemplatesService } from './inspection-templates.service.ts';
import { CreateInspectionTemplatesDto } from './dto/create-inspection-templates.dto.ts';
import { UpdateInspectionTemplatesDto } from './dto/update-inspection-templates.dto.ts';
import { QueryInspectionTemplatesDto } from './dto/query-inspection-templates.dto.ts';

/** แม่แบบ Checklist การตรวจ — /inspection-templates */
@Controller('inspection-templates')
export class InspectionTemplatesController {
  constructor(private readonly service: InspectionTemplatesService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryInspectionTemplatesDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateInspectionTemplatesDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateInspectionTemplatesDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** เพิ่มหัวข้อ */
  @Post(':id/items')
  addItem(@Param('id') id: string, @Body() dto: CreateInspectionTemplatesDto) {
    // TODO
  }

  /** ออกเวอร์ชันใหม่ */
  @Post(':id/publish')
  publishVersion(@Param('id') id: string) {
    // TODO
  }
}
