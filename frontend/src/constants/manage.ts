import type { ManageKind, Role } from '../types/user'

/** หน้าจัดการบัญชีแต่ละกลุ่ม: ชื่อหน้า / ชื่อเรียก / บทบาทที่อยู่ในกลุ่ม */
export const MANAGE: Record<ManageKind, { title: string; singular: string; roles: Role[] }> = {
  technician: { title: 'จัดการบัญชีช่าง', singular: 'Technician', roles: ['TECHNICIAN'] },
  viewer: { title: 'จัดการบัญชีผู้ใช้ทั่วไป', singular: 'Viewer', roles: ['VIEWER'] },
  admin: { title: 'จัดการบัญชี Admin', singular: 'Admin', roles: ['SUPER_ADMIN', 'ADMIN'] },
}

/** ชื่อบทบาทแบบสั้น */
export const ROLE_NAME: Record<Role, string> = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  TECHNICIAN: 'Technician',
  VIEWER: 'Viewer',
}

/** Super Admin หรือ Admin */
export const isAdminRole = (r?: Role) => r === 'SUPER_ADMIN' || r === 'ADMIN'
