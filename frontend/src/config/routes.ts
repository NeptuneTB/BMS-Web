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
  scheduleChanges: '/schedule-changes',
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

/** path หน้า Work Order + เปิดแผงรายละเอียด (?id=) */
export function workOrderPath(id?: string) {
  return id ? `/work-orders?id=${encodeURIComponent(id)}` : '/work-orders'
}
