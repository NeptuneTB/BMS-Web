import type { Device } from './device'
import type { RecordStatus } from './record'

/** งานที่กำลังจะมาถึง (Home) */
export interface NotificationItem {
  recordId: string
  date: string
  diff: number
  status: RecordStatus
  service: string
  device: Device
}

/** ชนิดแจ้งเตือน (ตรงกับ backend NotificationType) */
export type NotificationType =
  | 'DUE_SOON'
  | 'OVERDUE'
  | 'PENDING_CONFIRMATION'
  | 'SCHEDULE_CHANGE_REQUESTED'
  | 'SCHEDULE_CHANGE_REVIEWED'
  | 'WORK_ORDER_ASSIGNED'
  | 'WORK_ORDER_CLOSE_REQUESTED'
  | 'WORK_ORDER_REVIEWED'

/** แจ้งเตือนในกระดิ่ง (ตาราง notifications) */
export interface BellNotification {
  id: string
  type: NotificationType
  title: string
  body: string
  createdAt: number
  readAt: number | null
  request: { id: string; date: string; status: RecordStatus; device: Device } | null
  workOrder: { id: string; code: string } | null
}

export interface NotificationList {
  unread: number
  items: BellNotification[]
}

/** กฎแจ้งเตือน (Settings) */
export interface NotificationRule {
  type: NotificationType
  label: string
  recipients: string
  roles: boolean
  days: boolean
  enabled: boolean
  daysBefore: number[]
  recipientRoles: import('./user').Role[]
  updatedBy: string | null
  updatedAt: number | null
}
