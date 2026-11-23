/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "บันทึกการใช้งาน (ใครทำอะไรเมื่อไร)" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/audit-logs/audit-logs.service.ts
 *   - modules/audit-logs/dto/create-audit-logs.dto.ts
 *   - modules/audit-logs/dto/query-audit-logs.dto.ts
 *   - modules/audit-logs/dto/update-audit-logs.dto.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/audit-logs/audit-logs.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service.ts';
import { CreateAuditLogsDto } from './dto/create-audit-logs.dto.ts';
import { UpdateAuditLogsDto } from './dto/update-audit-logs.dto.ts';
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto.ts';

/** Audit Log (อ่านอย่างเดียวจาก API) — /audit-logs */
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly service: AuditLogsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryAuditLogsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateAuditLogsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAuditLogsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
