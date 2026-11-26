import { defaultPermissions, ROLES, type Permission } from '@bms/shared'
import type { Role } from './user'

/** รหัสสิทธิ์ — รายการกลางอยู่ที่ PERMISSIONS ใน @bms/shared (ชุดเดียวกับ backend) */
export type { Permission }

/** สิทธิ์ตั้งต้นของแต่ละบทบาท — ใช้กับข้อมูลจำลองเท่านั้น (ระบบจริงอ่านจาก backend ที่ Super Admin ปรับได้) */
export const DEFAULT_PERMISSIONS = Object.fromEntries(ROLES.map((r) => [r, defaultPermissions(r)])) as Record<Role, Permission[]>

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
