/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "การตรวจว่าระบบยังทำงานปกติ" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/health/health.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/health/health.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service.ts';

/** Health check (API / DB / Redis / Storage) — /health */
@Controller('health')
export class HealthController {
  constructor(private readonly service: HealthService) {}

  /** สถานะระบบ */
  @Get()
  check() {
    // TODO
  }
}
