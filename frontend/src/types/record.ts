/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูล Request / งานตรวจ 1 รายการ (วันที่ สถานะ บริการ รายละเอียด ลายเซ็น รูป ไฟล์)
 *   และสถานะงานเป็นภาษาไทย
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/attachment.ts
 *   - types/device.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - api/inspections.api.ts
 *   - components/calendar/CalendarModal.tsx
 *   - components/calendar/DayPopup.tsx
 *   - components/detail/DetailHeader.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/sections/PersonSection.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - components/detail/sections/RequestSection.tsx
 *   - components/ui/StatusBadge.tsx
 *   - constants/status.ts
 *   - mocks/handlers.ts
 *   - …และอีก 2 ไฟล์ (ดู docs/code-guide/file-map.md)
 * ── จบคู่มือไฟล์ ──
 */
import type { Attachment } from './attachment'
import type { Device, InspectionValue } from './device'

export type RecordStatus =
  | 'รอดำเนินการ'    // PENDING
  | 'กำลังดำเนินการ' // IN_PROGRESS
  | 'เสร็จสิ้น'      // COMPLETED
  | 'ยกเลิก'         // CANCELLED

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
