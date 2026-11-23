/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/users/profile.controller.ts
 *   - modules/users/users.controller.ts
 * ── จบคู่มือไฟล์ ──
 */
/** เปลี่ยนรหัสผ่านของตัวเอง (My User) */
export class ChangePasswordDto {
  oldPassword: string;
  newPassword: string;
}

/** Admin รีเซ็ตรหัสผ่านให้บัญชีอื่น */
export class ResetPasswordDto {
  newPassword: string;
}
