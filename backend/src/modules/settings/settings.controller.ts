/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "ค่าตั้งระบบ" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/settings/dto/create-settings.dto.ts
 *   - modules/settings/dto/query-settings.dto.ts
 *   - modules/settings/dto/update-settings.dto.ts
 *   - modules/settings/settings.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/settings/settings.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { SettingsService } from './settings.service.ts';
import { CreateSettingsDto } from './dto/create-settings.dto.ts';
import { UpdateSettingsDto } from './dto/update-settings.dto.ts';
import { QuerySettingsDto } from './dto/query-settings.dto.ts';

/** System Settings + Reference Data + Notification Rules — /settings */
@Controller('settings')
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QuerySettingsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateSettingsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSettingsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
