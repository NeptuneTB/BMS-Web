/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวช่วยสร้างข้อความแสดงผล: ชื่อหมวด ชื่ออุปกรณ์ ชื่อ-นามสกุล และคำอธิบายบทบาท
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - constants/categories.ts
 *   - types/device.ts
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/DayPopup.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/layout/AppLayout.tsx
 *   - components/layout/NotificationBell.tsx
 *   - components/layout/ProfileMenu.tsx
 *   - pages/home/UpcomingList.tsx
 *   - pages/login/index.tsx
 *   - pages/manage/ManageAccountsPage.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - pages/my-account/index.tsx
 *   - pages/my-request/AddRequestForm.tsx
 *   - …และอีก 1 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
import { CATEGORIES } from '../constants/categories'
import type { User } from '../types/user'
import type { Device } from '../types/device'

/** ชื่อหมวดจาก key */
export function catLabel(key: string) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key
}

/** ชื่อแสดงผลอุปกรณ์ (ต่อ tag ถ้ามีชื่อซ้ำ) */
export function devLabel(d: Device) {
  return d.tag ? `${d.name} [${d.tag}]` : d.name
}

/** ข้อความบทบาท */
export function roleLabel(u: User | null) {
  if (!u) return ''
  if (u.role === 'VIEWER') return 'Viewer — ผู้ใช้ทั่วไป (ดูข้อมูลอย่างเดียว)'
  if (u.role === 'TECHNICIAN') return 'Technician — ช่าง (กรอกข้อมูลได้)'
  if (u.role === 'SUPER_ADMIN') return 'Super Admin (จัดการบัญชี Admin ได้)'
  return 'Admin (จัดการบัญชีช่าง/ผู้ใช้ทั่วไป และอนุมัติงาน)'
}

/** ชื่อ-นามสกุล */
export function fullName(u: Pick<User, 'firstName' | 'lastName' | 'username'> | null) {
  if (!u) return ''
  return `${u.firstName} ${u.lastName}`.trim() || u.username
}
