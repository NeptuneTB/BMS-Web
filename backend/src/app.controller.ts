/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวรับคำขอที่หน้าแรกของ API (GET /api/v1) — มาจากแม่แบบ NestJS ใช้ทดสอบว่า server เปิดอยู่
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - app.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.controller.spec.ts
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.ts';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
