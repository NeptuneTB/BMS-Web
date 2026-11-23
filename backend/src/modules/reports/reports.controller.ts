/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "รายงาน" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/dto/pagination.dto.ts
 *   - modules/reports/reports.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/reports/reports.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ReportsService } from './reports.service.ts';
import { PaginationDto } from '../../common/dto/pagination.dto.ts';

/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) — /reports */
@Controller('reports')
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  /** ข้อมูลรายงานตามชนิด */
  @Get(':type')
  getReport(@Param('type') type: string, @Query() query: PaginationDto) {
    // TODO
  }

  /** Export PDF / Excel */
  @Post(':type/export')
  requestExport(@Param('type') type: string, @Query('format') format: string) {
    // TODO
  }

  /** สถานะ export */
  @Get('exports/:jobId')
  getExportStatus(@Param('jobId') jobId: string) {
    // TODO
  }

  /** ดาวน์โหลด */
  @Get('exports/:jobId/download')
  downloadExport(@Param('jobId') jobId: string) {
    // TODO
  }
}
