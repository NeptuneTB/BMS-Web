/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลตั้งต้น" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/seed/seed.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/seed/seed.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Post } from '@nestjs/common';
import { SeedService } from './seed.service.ts';

/** Reset demo data */
@Controller('seed')
export class SeedController {
  constructor(private readonly service: SeedService) {}

  /** Reset demo data */
  @Post('reset')
  resetDemo() {
    // TODO
  }
}
