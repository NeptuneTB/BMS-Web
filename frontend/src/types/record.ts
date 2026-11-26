import type { RecordStatusTh, RecurrenceUnit } from '@bms/shared'
import type { Attachment } from './attachment'
import type { Device, InspectionValue } from './device'

/** สถานะงานเป็นข้อความไทย (รอดำเนินการ / กำลังดำเนินการ / รอการยืนยัน / เสร็จสิ้น / ยกเลิก / ข้ามรอบ) — รหัสคู่กันดู RECORD_STATUS_TH ใน @bms/shared */
export type RecordStatus = RecordStatusTh

/** หน่วยรอบตรวจ DAY / WEEK / MONTH / YEAR */
export type { RecurrenceUnit }

/** รอบตรวจ: ทุก interval × unit (นับจากวันที่กำหนด ไม่ใช่วันที่ทำเสร็จ) */
export interface Recurrence {
  unit: RecurrenceUnit
  interval: number
}

/** คำขอเลื่อน / ข้ามรอบ */
export interface ScheduleChange {
  id: string
  requestId: string
  type: 'POSTPONE' | 'SKIP'
  fromDate: string
  toDate: string | null
  reason: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  requestedBy: string
  reviewedBy: string | null
  reviewedAt: number | null
  reviewNote: string
  createdAt: number
}

/** ผู้ลงนาม */
export interface SignatureBlock {
  company: string
  name: string
  signature: string
  date: string
}

/** รายการ Request / งานตรวจสอบ */
export interface MaintenanceRecord {
  id: string
  deviceId: string
  date: string
  status: RecordStatus
  service: string
  description: string
  location: string
  servicePerson: SignatureBlock
  customer: SignatureBlock
  inspection: Record<string, InspectionValue>
  images: Attachment[]
  files: Attachment[]
  createdBy: string
  createdAt: number
  autoConfirmHours?: number | null
  submittedAt?: number | null
  confirmedBy?: string | null
  confirmedAt?: number | null
  recurrence?: Recurrence | null
  seriesSeq?: number | null
  plannedDate?: string | null
  pendingChange?: ScheduleChange | null
  workOrders?: { id: string; code: string; title: string; status: string }[]
}

/** รายการแบบย่อ + อุปกรณ์ (ใช้ใน Home / My Request / ปฏิทิน) */
export interface RecordSummary {
  id: string
  date: string
  status: RecordStatus
  service: string
  location: string
  device: Device
}

/** ส่วนที่แก้ไขได้ในแผงรายละเอียด */
export type RecordSection = 'request' | 'inspection' | 'service' | 'customer'
