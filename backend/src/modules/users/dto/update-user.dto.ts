/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูล (DTO) ของ "บัญชีผู้ใช้" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/enums/role.enum.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/users/profile.controller.ts
 *   - modules/users/users.controller.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { Role } from '../../../common/enums/role.enum.ts';

/** แก้ไขบัญชี (ส่งเฉพาะช่องที่เปลี่ยน) */
export class UpdateUserDto {
  username?: string;
  role?: Role;
  firstName?: string;
  lastName?: string;
  empId?: string;
  jobTitle?: string;
  company?: string;
  avatar?: string;
  active?: boolean;
}
