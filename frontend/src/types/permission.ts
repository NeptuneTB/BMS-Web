import type { Role } from './user'

/** รหัสสิทธิ์ (ตรงกับ backend/src/common/permissions/permissions.ts) */
export type Permission =
  | 'records.edit'
  | 'records.submit'
  | 'records.approve'
  | 'records.delete'
  | 'records.myRequest'
  | 'schedule.request'
  | 'schedule.review'
  | 'workOrders.create'
  | 'workOrders.work'
  | 'workOrders.manage'
  | 'dashboard.view'
  | 'reports.export'
  | 'users.manageStaff'
  | 'users.manageAdmins'
  | 'settings.notifications'
  | 'settings.roles'

/** สิทธิ์ตั้งต้นของแต่ละบทบาท — ใช้กับข้อมูลจำลองเท่านั้น (ระบบจริงอ่านจาก backend ที่ Super Admin ปรับได้) */
export const DEFAULT_PERMISSIONS: Record<Role, Permission[]> = {
  SUPER_ADMIN: [
    'records.edit', 'records.approve', 'records.delete', 'records.myRequest',
    'schedule.review', 'workOrders.create', 'workOrders.work', 'workOrders.manage',
    'dashboard.view', 'reports.export', 'users.manageStaff', 'users.manageAdmins',
    'settings.notifications', 'settings.roles',
  ],
  ADMIN: [
    'records.edit', 'records.approve', 'records.delete', 'records.myRequest',
    'schedule.review', 'workOrders.create', 'workOrders.work', 'workOrders.manage',
    'dashboard.view', 'reports.export', 'users.manageStaff', 'settings.notifications',
  ],
  TECHNICIAN: [
    'records.edit', 'records.submit', 'schedule.request', 'workOrders.create', 'workOrders.work',
    'dashboard.view', 'reports.export',
  ],
  VIEWER: ['dashboard.view', 'reports.export'],
}

/** หน้า Settings > สิทธิ์ตามบทบาท */
export interface PermissionInfo {
  key: Permission
  label: string
  group: string
  locked: boolean
  defaults: Role[]
}
export interface RolePermissions {
  role: Role
  permissions: Permission[]
}
