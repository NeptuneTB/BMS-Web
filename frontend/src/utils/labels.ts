import type { Account } from '../types/account'
import type { Device } from '../types/device'

/** ชื่อหมวดจาก key */
export function catLabel(key: string) {
  // TODO
}

/** ชื่อแสดงผลอุปกรณ์ (ต่อ tag ถ้ามีชื่อซ้ำ) */
export function devLabel(d: Device) {
  // TODO
}

/** ข้อความบทบาท */
export function roleLabel(u: Account | null) {
  // TODO
}

/** ชื่อ-นามสกุล */
export function fullName(u: Account | null) {
  // TODO
}
