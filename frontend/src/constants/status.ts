import type { RecordStatus } from '../types/record'

/** สถานะงานทั้งหมด */
export const STATUSES: RecordStatus[] = ['รอดำเนินการ', 'กำลังดำเนินการ', 'รอการยืนยัน', 'เสร็จสิ้น', 'ยกเลิก']

/** สถานะที่เฉพาะ Admin / Super Admin ตั้งได้ (ช่างต้องส่งเป็น รอการยืนยัน ก่อน) */
export const ADMIN_ONLY_STATUSES: RecordStatus[] = ['เสร็จสิ้น']

/** class ของป้ายสถานะ */
export const STATUS_CLASS: Record<RecordStatus, string> = {
  รอดำเนินการ: 'st-pending',
  กำลังดำเนินการ: 'st-progress',
  รอการยืนยัน: 'st-review',
  เสร็จสิ้น: 'st-done',
  ยกเลิก: 'st-cancel',
}

/** ตัวเลือกเวลายืนยันอัตโนมัติ (หน่วยที่ผู้ใช้เลือกได้ — เก็บจริงเป็นชั่วโมง) */
export const AUTO_CONFIRM_UNITS = [
  { key: 'hour', label: 'ชั่วโมง', hours: 1 },
  { key: 'day', label: 'วัน', hours: 24 },
] as const

/** ข้อความแสดงระยะเวลายืนยันอัตโนมัติ เช่น "3 วัน" / "12 ชั่วโมง" */
export function autoConfirmLabel(hours?: number | null) {
  if (!hours) return 'ไม่ยืนยันอัตโนมัติ (Admin ต้องยืนยันเอง)'
  return hours % 24 === 0 ? `ยืนยันอัตโนมัติหลังส่งงาน ${hours / 24} วัน` : `ยืนยันอัตโนมัติหลังส่งงาน ${hours} ชั่วโมง`
}
