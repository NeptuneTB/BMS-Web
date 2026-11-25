import { RECORD_STATUS_TH, RECURRENCE_UNIT_TH, recurrenceLabel, WO_PRIORITY_TH } from '@bms/shared'
import type { RecordStatus, RecurrenceUnit } from '../types/record'
import type { WorkOrderPriority, WorkOrderStatus } from '../types/work-order'

/** สถานะงานทั้งหมด */
export const STATUSES = Object.values(RECORD_STATUS_TH) as RecordStatus[]

/** สถานะที่เฉพาะ Admin / Super Admin ตั้งได้ (ช่างต้องส่งเป็น รอการยืนยัน ก่อน) */
export const ADMIN_ONLY_STATUSES: RecordStatus[] = ['เสร็จสิ้น', 'ข้ามรอบ']

/** สถานะที่ยังต้องทำงาน (ขอเลื่อน / ข้ามรอบได้) */
export const OPEN_STATUSES: RecordStatus[] = ['รอดำเนินการ', 'กำลังดำเนินการ']

/** class ของป้ายสถานะ */
export const STATUS_CLASS: Record<RecordStatus, string> = {
  รอดำเนินการ: 'st-pending',
  กำลังดำเนินการ: 'st-progress',
  รอการยืนยัน: 'st-review',
  เสร็จสิ้น: 'st-done',
  ยกเลิก: 'st-cancel',
  ข้ามรอบ: 'st-cancel',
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

/** หน่วยรอบตรวจ (ลำดับในช่องเลือก) */
export const RECURRENCE_UNITS = (Object.keys(RECURRENCE_UNIT_TH) as RecurrenceUnit[]).map((key) => ({ key, label: RECURRENCE_UNIT_TH[key] }))

/** ข้อความรอบตรวจ เช่น "ทุก 3 เดือน" */
export { recurrenceLabel }

/* ---------- Work Order ---------- */
export const WO_STATUS_CLASS: Record<WorkOrderStatus, string> = {
  เปิดงาน: 'st-pending',
  มอบหมายแล้ว: 'st-pending',
  กำลังดำเนินการ: 'st-progress',
  พักงาน: 'st-cancel',
  รออนุมัติปิดงาน: 'st-review',
  ปิดงาน: 'st-done',
  ยกเลิก: 'st-cancel',
}
export const WO_PRIORITIES = Object.values(WO_PRIORITY_TH) as WorkOrderPriority[]
export const WO_PRIORITY_CLASS: Record<WorkOrderPriority, string> = {
  ต่ำ: 'pr-low',
  กลาง: 'pr-mid',
  สูง: 'pr-high',
  สำคัญ: 'pr-crit',
}
/** สถานะที่ยังไม่จบ */
export const WO_OPEN_STATUSES: WorkOrderStatus[] = ['เปิดงาน', 'มอบหมายแล้ว', 'กำลังดำเนินการ', 'พักงาน', 'รออนุมัติปิดงาน']
