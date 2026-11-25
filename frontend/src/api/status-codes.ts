/** แปลงรหัสสถานะของ backend <-> ข้อความภาษาไทยที่หน้าเว็บใช้ (ข้อความชุดเดียวกับรายงานของ backend — @bms/shared) */
import {
  invert,
  RECORD_STATUS_TH,
  WO_PRIORITY_TH,
  WO_STATUS_TH,
  type RecordStatusCode,
  type WorkOrderPriorityCode,
  type WorkOrderStatusCode,
} from '@bms/shared'
import type { RecordStatus } from '../types/record'
import type { WorkOrderPriority, WorkOrderStatus } from '../types/work-order'

export { RECORD_STATUS_TH, WO_PRIORITY_TH, WO_STATUS_TH }
export type { RecordStatusCode, WorkOrderPriorityCode, WorkOrderStatusCode }

const TO_CODE = invert(RECORD_STATUS_TH)
export const statusToThai = (code: RecordStatusCode): RecordStatus => RECORD_STATUS_TH[code] ?? (code as unknown as RecordStatus)
export const statusToCode = (s: RecordStatus): RecordStatusCode => TO_CODE[s]

/** แปลง field status ของ object ที่มาจาก backend */
export const withThaiStatus = <T extends { status: unknown }>(o: T) => ({ ...o, status: statusToThai(o.status as RecordStatusCode) })

/* ---------- Work Order ---------- */
const WO_STATUS_CODE = invert(WO_STATUS_TH)
const WO_PRIORITY_CODE = invert(WO_PRIORITY_TH)

export const woStatusToThai = (c: string): WorkOrderStatus => WO_STATUS_TH[c as WorkOrderStatusCode] ?? (c as WorkOrderStatus)
export const woStatusToCode = (s: WorkOrderStatus): WorkOrderStatusCode => WO_STATUS_CODE[s]
export const woPriorityToThai = (c: string): WorkOrderPriority => WO_PRIORITY_TH[c as WorkOrderPriorityCode] ?? (c as WorkOrderPriority)
export const woPriorityToCode = (p: WorkOrderPriority): WorkOrderPriorityCode => WO_PRIORITY_CODE[p]
