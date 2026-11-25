import type { Permission } from './permission'

/** บทบาทผู้ใช้ (ตรงกับ enum Role ของ backend — ADR-0002) */
export type { Role } from '@bms/shared'
import type { Role } from '@bms/shared'

/** กลุ่มบัญชีในหน้าจัดการบัญชี: admin = Super Admin + Admin */
export type ManageKind = 'admin' | 'technician' | 'viewer'

/** บัญชีผู้ใช้ */
export interface User {
  id: string
  username: string
  role: Role
  firstName: string
  lastName: string
  empId: string
  jobTitle: string
  company: string
  avatar: string
  active: boolean
  /** สิทธิ์ของบทบาท (จาก backend ตอนล็อกอิน / auth/me) */
  permissions?: Permission[]
}
