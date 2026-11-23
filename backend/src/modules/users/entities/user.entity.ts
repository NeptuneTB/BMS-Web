/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "บัญชีผู้ใช้" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/enums/role.enum.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - common/permissions/permissions.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { Role } from '../../../common/enums/role.enum.ts';

/** บัญชีผู้ใช้ (Super Admin / Admin / Technician / Viewer) */
export interface User {
  id: string; // เช่น A001
  username: string;
  passwordHash: string;
  role: Role;
  firstName: string;
  lastName: string;
  empId: string;
  jobTitle: string;
  company: string;
  avatar: string;
  active: boolean; // false = ถูกระงับ
}
