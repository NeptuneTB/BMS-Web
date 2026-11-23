/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่อที่อยู่ (URL) ของทุกหน้า เช่น หน้า Home คือ /, หน้า My Account คือ /account —
 *   ทุกไฟล์อ้างที่อยู่จากที่นี่ เปลี่ยนที่เดียวพอ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/device.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/ProtectedRoute.tsx
 *   - app/router/routes.tsx
 *   - components/layout/AppLayout.tsx
 *   - components/layout/NotificationBell.tsx
 *   - components/layout/ProfileMenu.tsx
 *   - components/layout/Sidebar.tsx
 *   - pages/home/index.tsx
 *   - pages/login/index.tsx
 *   - pages/my-account/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { DeviceCategory } from '../types/device'

/** path ของทุกหน้า */
export const ROUTES = {
  // ---- ตาม mockup ----
  login: '/login',
  home: '/',
  ups: '/ups',
  battery: '/battery',
  chiller: '/chiller',
  electrical: '/electrical',
  myRequest: '/my-request',
  myAccount: '/account',
  myAccountEdit: '/account/edit',
  myAccountPassword: '/account/password',
  manageTech: '/manage/tech',
  manageUser: '/manage/user',
  manageAdmin: '/manage/admin',
  // ---- ตาม architecture ----
  dashboard: '/dashboard',
  equipment: '/equipment',
  maintenancePlans: '/maintenance-plans',
  inspectionTemplates: '/inspection-templates',
  inspections: '/inspections',
  workOrders: '/work-orders',
  reports: '/reports',
  notifications: '/notifications',
  auditLogs: '/audit-logs',
  settings: '/settings',
} as const

export type RouteKey = keyof typeof ROUTES

/** path หน้าหมวดอุปกรณ์ + เปิดแผงรายละเอียดของอุปกรณ์/รายการ (?device=&record=) */
export function devicePath(cat: DeviceCategory, deviceId?: string, recordId?: string) {
  const q = new URLSearchParams()
  if (deviceId) q.set('device', deviceId)
  if (recordId) q.set('record', recordId)
  const s = q.toString()
  return `/${cat}${s ? `?${s}` : ''}`
}
