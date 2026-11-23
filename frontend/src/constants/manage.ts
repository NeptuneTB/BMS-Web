/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ข้อมูลของหน้าจัดการบัญชีแต่ละกลุ่ม (ชื่อหน้า และบทบาทที่อยู่ในกลุ่ม) และชื่อบทบาทแบบสั้นสำหรับแสดงผล
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/manage/AccountForm.tsx
 *   - pages/manage/ManageAccountsPage.tsx
 *   - pages/manage/ManagePanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { ManageKind, Role } from '../types/user'

/** หน้าจัดการบัญชีแต่ละกลุ่ม: ชื่อหน้า / ชื่อเรียก / บทบาทที่อยู่ในกลุ่ม */
export const MANAGE: Record<ManageKind, { title: string; singular: string; roles: Role[] }> = {
  technician: { title: 'จัดการบัญชีช่าง', singular: 'Technician', roles: ['TECHNICIAN'] },
  viewer: { title: 'จัดการบัญชีผู้ใช้ทั่วไป', singular: 'Viewer', roles: ['VIEWER'] },
  admin: { title: 'จัดการบัญชี Admin', singular: 'Admin', roles: ['SUPER_ADMIN', 'ADMIN'] },
}

/** ชื่อบทบาทแบบสั้น */
export const ROLE_NAME: Record<Role, string> = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  TECHNICIAN: 'Technician',
  VIEWER: 'Viewer',
}

/** Super Admin หรือ Admin */
export const isAdminRole = (r?: Role) => r === 'SUPER_ADMIN' || r === 'ADMIN'
