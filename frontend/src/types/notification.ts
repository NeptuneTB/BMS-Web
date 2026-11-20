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
