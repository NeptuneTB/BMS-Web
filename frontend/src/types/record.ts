import type { Attachment } from './attachment'
import type { Device, InspectionValue } from './device'

export type RecordStatus =
  | 'รอดำเนินการ'    // PENDING
  | 'กำลังดำเนินการ' // IN_PROGRESS
  | 'รอการยืนยัน'    // PENDING_CONFIRMATION (ช่างส่งงานแล้ว รอ Admin ยืนยัน)
  | 'เสร็จสิ้น'      // COMPLETED
  | 'ยกเลิก'         // CANCELLED
  | 'ข้ามรอบ'        // SKIPPED (Admin อนุมัติคำขอข้ามรอบ)

/** หน่วยรอบตรวจ */
export type RecurrenceUnit = 'DAY' | 'WEEK' | 'MONTH' | 'YEAR'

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
  /** วันที่ใหม่ (เฉพาะ POSTPONE) */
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
  /** data URL ของรูปลายเซ็น ('' = ยังไม่เซ็น) */
  signature: string
  /** YYYY-MM-DD */
  date: string
}

/** รายการ Request / งานตรวจสอบ */
export interface MaintenanceRecord {
  id: string
  deviceId: string
  /** YYYY-MM-DD */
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
  /** ยืนยันอัตโนมัติเมื่อส่งงานแล้วผ่านไปกี่ชั่วโมง (null / ไม่มี = ต้องให้ Admin ยืนยันเอง) — กำหนดตอนสร้าง Request */
  autoConfirmHours?: number | null
  /** เวลาที่ช่างส่งงาน (เปลี่ยนเป็น รอการยืนยัน) — ใช้นับเวลายืนยันอัตโนมัติ */
  submittedAt?: number | null
  /** ผู้ยืนยัน (username) — 'auto' = ระบบยืนยันอัตโนมัติ */
  confirmedBy?: string | null
  confirmedAt?: number | null
  /** รอบตรวจ (null = ไม่มีรอบ) — รอบถัดไปสร้างอัตโนมัติเมื่อรายการนี้ เสร็จสิ้น / ข้ามรอบ */
  recurrence?: Recurrence | null
  /** รอบที่เท่าไรในชุด (0 = รอบแรก) */
  seriesSeq?: number | null
  /** วันที่ตามรอบก่อนเลื่อน */
  plannedDate?: string | null
  /** คำขอเลื่อน / ข้ามรอบที่รออนุมัติ */
  pendingChange?: ScheduleChange | null
  /** Work Order ที่เปิดจากรายการนี้ (status เป็นรหัส) */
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
