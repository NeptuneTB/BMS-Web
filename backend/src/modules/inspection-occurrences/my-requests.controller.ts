/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอของ My Request (/my-requests): ดูและแจ้งงานของตัวเอง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-occurrences/dto/create-record.dto.ts
 *   - modules/inspection-occurrences/records.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/inspection-occurrences.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Get, Post } from '@nestjs/common';
import { RecordsService } from './records.service.ts';
import { CreateRecordDto } from './dto/create-record.dto.ts';

/** หน้า My Request (ผู้ใช้ทั่วไป + Admin) */
@Controller('my-requests')
export class MyRequestsController {
  constructor(private readonly service: RecordsService) {}

  /** Request ที่ตัวเองแจ้ง */
  @Get()
  findMine() {
    // TODO
  }

  /** แจ้ง Request ใหม่ */
  @Post()
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }
}
