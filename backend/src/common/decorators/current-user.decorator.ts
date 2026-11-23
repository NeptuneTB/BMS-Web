/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ทางลัดให้ controller รู้ว่าใครเป็นคนส่งคำขอนี้
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

/** ดึงบัญชีที่ล็อกอินอยู่จาก request */
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  // TODO
  void ctx;
});
