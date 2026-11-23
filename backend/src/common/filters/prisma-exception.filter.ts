/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แปลง error จากฐานข้อมูล (เช่น ข้อมูลซ้ำ) เป็นข้อความที่หน้าเว็บเข้าใจ
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';

/** แปลง Error จาก Prisma (unique / FK / not found) เป็น HTTP error ที่เหมาะสม */
@Catch()
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // TODO
  }
}
