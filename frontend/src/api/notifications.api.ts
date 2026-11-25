import type { NotificationItem } from '../types/notification'
import { env } from '../config/env'
import { mock } from './mock'
import { get } from './client'
import { withThaiStatus } from './status-codes'

/** แจ้งเตือนรวมทั้งหมด (ทุกหมวด / ทุกอุปกรณ์) */
export async function listNotifications(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).listNotifications()
  return (await get<NotificationItem[]>('/notifications')).map(withThaiStatus)
}
