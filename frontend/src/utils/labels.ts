import { CATEGORIES } from '../constants/categories'
import type { Account } from '../types/account'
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
export function roleLabel(u: Account | null) {
  if (!u) return ''
  if (u.role === 'user') return 'ผู้ใช้ทั่วไป (ดูข้อมูลอย่างเดียว)'
  if (u.role === 'tech') return 'ช่าง (กรอกข้อมูลได้)'
  return u.level === 1 ? 'Admin ระดับ 1 (จัดการบัญชี Admin ได้)' : 'Admin ระดับ 2'
}

/** ชื่อ-นามสกุล */
export function fullName(u: Pick<Account, 'firstName' | 'lastName' | 'username'> | null) {
  if (!u) return ''
  return `${u.firstName} ${u.lastName}`.trim() || u.username
}
