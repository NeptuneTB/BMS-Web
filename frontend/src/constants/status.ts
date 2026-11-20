import type { RecordStatus } from '../types/record'

/** สถานะงานทั้งหมด */
export const STATUSES: RecordStatus[] = ['Pending', 'In Progress', 'Completed', 'Cancelled']

/** class ของป้ายสถานะ */
export const STATUS_CLASS: Record<RecordStatus, string> = {
  Pending: 'st-pending',
  'In Progress': 'st-progress',
  Completed: 'st-done',
  Cancelled: 'st-cancel',
}
