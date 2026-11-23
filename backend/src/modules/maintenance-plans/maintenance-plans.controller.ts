/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "แผนบำรุงรักษา" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/maintenance-plans/dto/create-maintenance-plans.dto.ts
 *   - modules/maintenance-plans/dto/query-maintenance-plans.dto.ts
 *   - modules/maintenance-plans/dto/update-maintenance-plans.dto.ts
 *   - modules/maintenance-plans/maintenance-plans.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/maintenance-plans/maintenance-plans.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { MaintenancePlansService } from './maintenance-plans.service.ts';
import { CreateMaintenancePlansDto } from './dto/create-maintenance-plans.dto.ts';
import { UpdateMaintenancePlansDto } from './dto/update-maintenance-plans.dto.ts';
import { QueryMaintenancePlansDto } from './dto/query-maintenance-plans.dto.ts';

/** แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence) — /maintenance-plans */
@Controller('maintenance-plans')
export class MaintenancePlansController {
  constructor(private readonly service: MaintenancePlansService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryMaintenancePlansDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateMaintenancePlansDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMaintenancePlansDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** เปิดใช้แผน */
  @Post(':id/activate')
  activate(@Param('id') id: string) {
    // TODO
  }

  /** ระงับแผน */
  @Post(':id/suspend')
  suspend(@Param('id') id: string) {
    // TODO
  }

  /** ดูรอบตรวจล่วงหน้า */
  @Get(':id/preview')
  previewOccurrences(@Param('id') id: string, @Query('until') until: string) {
    // TODO
  }
}
