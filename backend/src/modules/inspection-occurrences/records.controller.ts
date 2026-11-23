/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอของ Request (/records): สร้าง ดู แก้ คัดลอก ลบ งานตรวจตาม mockup
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-occurrences/dto/create-record.dto.ts
 *   - modules/inspection-occurrences/dto/record-filter.dto.ts
 *   - modules/inspection-occurrences/dto/update-record.dto.ts
 *   - modules/inspection-occurrences/records.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/inspection-occurrences.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { RecordsService } from './records.service.ts';
import { CreateRecordDto } from './dto/create-record.dto.ts';
import { UpdateRecordDto, DuplicateRecordDto } from './dto/update-record.dto.ts';
import { RecordFilterDto } from './dto/record-filter.dto.ts';

/** All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด */
@Controller('records')
export class RecordsController {
  constructor(private readonly service: RecordsService) {}

  /** รายการ (?deviceId=&cat=) */
  @Get()
  findAll(@Query() filter: RecordFilterDto) {
    // TODO
  }

  /** งานที่กำลังจะมาถึง (Home) */
  @Get('upcoming')
  upcoming() {
    // TODO
  }

  /** รายการที่ใกล้วันนี้ที่สุด */
  @Get('nearest/:deviceId')
  pickNearest(@Param('deviceId') deviceId: string) {
    // TODO
  }

  /** รายละเอียดรายการ */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** เพิ่มรายการ */
  @Post()
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }

  /** แก้ไขรายการ */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRecordDto) {
    // TODO
  }

  /** Edit ทีละส่วน */
  @Patch(':id/sections/:section')
  updateSection(@Param('id') id: string, @Param('section') section: string, @Body() data: UpdateRecordDto) {
    // TODO
  }

  /** Duplicate */
  @Post(':id/duplicate')
  duplicate(@Param('id') id: string, @Body() dto: DuplicateRecordDto) {
    // TODO
  }

  /** Mark as Completed */
  @Post(':id/complete')
  markCompleted(@Param('id') id: string) {
    // TODO
  }

  /** Export */
  @Get(':id/export')
  exportRecord(@Param('id') id: string, @Query('format') format: string) {
    // TODO
  }

  /** Delete (Admin) */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
