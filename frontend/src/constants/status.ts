import type { RecordStatus } from '../types/record'

/** สถานะงานทั้งหมด */
export const STATUSES: RecordStatus[] = ['รอดำเนินการ', 'กำลังดำเนินการ', 'เสร็จสิ้น', 'ยกเลิก']

/** class ของป้ายสถานะ */
export const STATUS_CLASS: Record<RecordStatus, string> = {
  รอดำเนินการ: 'st-pending',
  กำลังดำเนินการ: 'st-progress',
  เสร็จสิ้น: 'st-done',
  ยกเลิก: 'st-cancel',
}
