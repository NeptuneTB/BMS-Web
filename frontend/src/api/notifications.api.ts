/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟังก์ชันดึงรายการแจ้งเตือนสำหรับกระดิ่งด้านบน (งานใกล้ถึงกำหนด/เลยกำหนด)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - mocks/handlers.ts
 *   - types/notification.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/layout/NotificationBell.tsx
 * ── จบคู่มือไฟล์ ──
 */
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
