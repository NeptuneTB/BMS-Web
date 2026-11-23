/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลแจ้งเตือน 1 รายการในกระดิ่ง (วันที่ อีกกี่วัน อุปกรณ์ สถานะ)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/device.ts
 *   - types/record.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - api/inspections.api.ts
 *   - api/notifications.api.ts
 *   - components/layout/NotificationBell.tsx
 *   - mocks/handlers.ts
 *   - pages/home/UpcomingList.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { Device } from './device'
import type { RecordStatus } from './record'

/** รายการแจ้งเตือนในกระดิ่ง / งานที่กำลังจะมาถึง (Home) */
export interface NotificationItem {
  recordId: string
  /** YYYY-MM-DD */
  date: string
  /** จำนวนวันจากวันนี้ (0 = วันนี้, ติดลบ = เลยกำหนด) */
  diff: number
  status: RecordStatus
  service: string
  device: Device
}
