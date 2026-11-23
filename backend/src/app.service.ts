/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ข้อความตอบกลับของหน้าแรก API (มาจากแม่แบบ NestJS)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.controller.spec.ts
 *   - app.controller.ts
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
