/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-occurrences/dto/create-inspection-occurrences.dto.ts
 *   - modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts
 *   - modules/inspection-occurrences/dto/update-inspection-occurrences.dto.ts
 *   - modules/inspection-occurrences/inspection-occurrences.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/inspection-occurrences.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
import { CreateInspectionOccurrencesDto } from './dto/create-inspection-occurrences.dto.ts';
import { UpdateInspectionOccurrencesDto } from './dto/update-inspection-occurrences.dto.ts';
import { QueryInspectionOccurrencesDto } from './dto/query-inspection-occurrences.dto.ts';

/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล — /inspection-occurrences */
@Controller('inspection-occurrences')
export class InspectionOccurrencesController {
  constructor(private readonly service: InspectionOccurrencesService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryInspectionOccurrencesDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateInspectionOccurrencesDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** มอบหมาย */
  @Post(':id/assign')
  assign(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** เริ่มตรวจ */
  @Post(':id/start')
  start(@Param('id') id: string) {
    // TODO
  }

  /** บันทึกผลตรวจ */
  @Put(':id/result')
  saveResult(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ปิดรอบตรวจ */
  @Post(':id/complete')
  complete(@Param('id') id: string) {
    // TODO
  }

  /** เลื่อนกำหนด */
  @Post(':id/reschedule')
  reschedule(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ข้ามรอบ */
  @Post(':id/skip')
  skip(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ยกเลิกรอบ */
  @Post(':id/cancel')
  cancel(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
}
