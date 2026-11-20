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
  manageTech: '/manage/tech',
  manageUser: '/manage/user',
  manageAdmin: '/manage/admin',
  // ---- ตาม architecture ----
  authCallback: '/auth/callback',
  dashboard: '/dashboard',
  buildings: '/buildings',
  locations: '/locations',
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
