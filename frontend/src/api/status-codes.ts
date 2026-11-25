/** แปลงรหัสสถานะของ backend <-> ข้อความภาษาไทยที่หน้าเว็บใช้ (type ใน src/types ใช้ภาษาไทยโดยตรง) */
import type { RecordStatus } from '../types/record'
import type { WorkOrderPriority, WorkOrderStatus } from '../types/work-order'

export type RecordStatusCode = 'PENDING' | 'IN_PROGRESS' | 'PENDING_CONFIRMATION' | 'COMPLETED' | 'CANCELLED' | 'SKIPPED'

const TO_THAI: Record<RecordStatusCode, RecordStatus> = {
  PENDING: 'รอดำเนินการ',
  IN_PROGRESS: 'กำลังดำเนินการ',
  PENDING_CONFIRMATION: 'รอการยืนยัน',
  COMPLETED: 'เสร็จสิ้น',
  CANCELLED: 'ยกเลิก',
  SKIPPED: 'ข้ามรอบ',
}
const TO_CODE = Object.fromEntries(Object.entries(TO_THAI).map(([k, v]) => [v, k])) as Record<RecordStatus, RecordStatusCode>

export const statusToThai = (code: RecordStatusCode): RecordStatus => TO_THAI[code] ?? (code as unknown as RecordStatus)
export const statusToCode = (s: RecordStatus): RecordStatusCode => TO_CODE[s]

/** แปลง field status ของ object ที่มาจาก backend */
export const withThaiStatus = <T extends { status: unknown }>(o: T) => ({ ...o, status: statusToThai(o.status as RecordStatusCode) })

/* ---------- Work Order ---------- */
export type WorkOrderStatusCode = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'ON_HOLD' | 'PENDING_CLOSE_APPROVAL' | 'CLOSED' | 'CANCELLED'
export type WorkOrderPriorityCode = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export const WO_STATUS_TH: Record<WorkOrderStatusCode, WorkOrderStatus> = {
  OPEN: 'เปิดงาน',
  ASSIGNED: 'มอบหมายแล้ว',
  IN_PROGRESS: 'กำลังดำเนินการ',
  ON_HOLD: 'พักงาน',
  PENDING_CLOSE_APPROVAL: 'รออนุมัติปิดงาน',
  CLOSED: 'ปิดงาน',
  CANCELLED: 'ยกเลิก',
}
export const WO_PRIORITY_TH: Record<WorkOrderPriorityCode, WorkOrderPriority> = {
  LOW: 'ต่ำ',
  MEDIUM: 'กลาง',
  HIGH: 'สูง',
  CRITICAL: 'สำคัญ',
}
const invert = <K extends string, V extends string>(m: Record<K, V>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [v, k])) as Record<V, K>
const WO_STATUS_CODE = invert(WO_STATUS_TH)
const WO_PRIORITY_CODE = invert(WO_PRIORITY_TH)

export const woStatusToThai = (c: string): WorkOrderStatus => WO_STATUS_TH[c as WorkOrderStatusCode] ?? (c as WorkOrderStatus)
export const woStatusToCode = (s: WorkOrderStatus): WorkOrderStatusCode => WO_STATUS_CODE[s]
export const woPriorityToThai = (c: string): WorkOrderPriority => WO_PRIORITY_TH[c as WorkOrderPriorityCode] ?? (c as WorkOrderPriority)
export const woPriorityToCode = (p: WorkOrderPriority): WorkOrderPriorityCode => WO_PRIORITY_CODE[p]
