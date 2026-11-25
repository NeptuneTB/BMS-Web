import type { BellNotification, NotificationList } from '../types/notification'
import { env } from '../config/env'
import { mock } from './mock'
import { get, post } from './client'
import { withThaiStatus } from './status-codes'

/** แจ้งเตือนในกระดิ่ง (ล่าสุด 50 รายการ + จำนวนที่ยังไม่อ่าน) */
export async function listNotifications(): Promise<NotificationList> {
  if (env.useMock) return (await mock()).listNotifications()
  const d = await get<NotificationList>('/notifications')
  return {
    unread: d.unread,
    items: d.items.map((n): BellNotification => ({ ...n, request: n.request && withThaiStatus(n.request) })),
  }
}

export async function markNotificationRead(id: string): Promise<void> {
  if (env.useMock) return (await mock()).markNotificationRead(id)
  await post(`/notifications/${id}/read`)
}

export async function markAllNotificationsRead(): Promise<void> {
  if (env.useMock) return (await mock()).markAllNotificationsRead()
  await post('/notifications/read-all')
}
