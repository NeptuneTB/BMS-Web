/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอของปฏิทิน (/calendar): งานรายเดือน/รายวัน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/inspection-occurrences/calendar.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/inspection-occurrences.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Get, Param, Query } from '@nestjs/common';
import { CalendarService } from './calendar.service.ts';

/** ปฏิทิน */
@Controller('calendar')
export class CalendarController {
  constructor(private readonly service: CalendarService) {}

  /** ปฏิทินรายเดือน */
  @Get()
  getMonth(@Query('year') year: string, @Query('month') month: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }

  /** ป๊อปอัพรายละเอียดวัน */
  @Get(':date')
  getDay(@Param('date') date: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }
}
