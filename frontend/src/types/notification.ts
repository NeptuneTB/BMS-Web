/** รายการแจ้งเตือนในกระดิ่ง */
export interface NotificationItem {
  recordId: string
  deviceId: string
  date: string
  diff: number
  urgent: boolean
}
