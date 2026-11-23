/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "หน้าสรุปตัวเลข (Dashboard)" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/dashboard/dashboard.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/dashboard/dashboard.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Get, Param, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service.ts';

/** ข้อมูล Dashboard — /dashboard */
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  /** ตัวเลขสรุป */
  @Get('summary')
  summary() {
    // TODO
  }

  /** ผลงานแยกตามมิติ */
  @Get('performance/:dimension')
  performanceBy(@Param('dimension') dimension: string) {
    // TODO
  }

  /** แนวโน้ม */
  @Get('trend/:metric')
  trend(@Param('metric') metric: string, @Query('from') from: string, @Query('to') to: string) {
    // TODO
  }
}
