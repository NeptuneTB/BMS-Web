/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูล (DTO) ของ "การเข้าสู่ระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร
 *   ชนิดอะไร
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/auth/auth.controller.ts
 * ── จบคู่มือไฟล์ ──
 */
/** ข้อมูลเข้าสู่ระบบ */
export class LoginDto {
  username: string;
  password: string;
}
