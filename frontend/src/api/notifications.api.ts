import type { NotificationItem } from '../types/notification'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** แจ้งเตือนรวมทั้งหมด (ทุกหมวด / ทุกอุปกรณ์) */
export async function listNotifications(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).listNotifications()
  // TODO: GET /notifications
  return []
}
