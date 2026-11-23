/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวจัดรูปแบบ error กลาง — เมื่อเกิดข้อผิดพลาด จะตอบกลับหน้าเว็บด้วยรูปแบบเดียวกันเสมอ
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - main.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';

/** แปลง Error ทุกชนิดเป็น Error Response Format กลาง (ไม่เปิดเผย stack trace) */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // TODO
  }
}
