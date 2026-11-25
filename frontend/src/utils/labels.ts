import type { User } from '../types/user'

/** ชื่อหมวด / ชื่ออุปกรณ์ — ชุดเดียวกับรายงานของ backend (@bms/shared) */
export { catLabel, devLabel } from '@bms/shared'

/** ข้อความบทบาท */
export function roleLabel(u: User | null) {
  if (!u) return ''
  if (u.role === 'VIEWER') return 'Viewer — ผู้ใช้ทั่วไป (ดูข้อมูลอย่างเดียว)'
  if (u.role === 'TECHNICIAN') return 'Technician — ช่าง (กรอกข้อมูลได้)'
  if (u.role === 'SUPER_ADMIN') return 'Super Admin (จัดการบัญชี Admin ได้)'
  return 'Admin (จัดการบัญชีช่าง/ผู้ใช้ทั่วไป, แจ้งงาน และอนุมัติงาน)'
}

/** ชื่อ-นามสกุล */
export function fullName(u: Pick<User, 'firstName' | 'lastName' | 'username'> | null) {
  if (!u) return ''
  return `${u.firstName} ${u.lastName}`.trim() || u.username
}
