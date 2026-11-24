import { env } from '../config/env'
import type { Role } from '../types/user'
import { useAuth } from './useAuth'

/** ตารางสิทธิ์ตามบทบาท (Perm ใน mockup) — ซ่อนปุ่มเพื่อ UX เท่านั้น backend ต้องตรวจซ้ำ */
export function usePermission() {
  const { user: u } = useAuth()
  // ช่วงยังไม่เปิดระบบล็อกอิน (VITE_AUTH_ENABLED=false) ให้เห็นทุกเมนู/ทุกปุ่ม
  const all = !env.authEnabled
  const is = (...roles: Role[]) => all || (!!u && roles.includes(u.role))
  return {
    /** Technician + Admin + Super Admin แก้ไขได้ */
    canEdit: () => is('TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'),
    /** Admin + Super Admin ลบได้ */
    canDelete: () => is('ADMIN', 'SUPER_ADMIN'),
    /** เฉพาะ Admin + Super Admin เห็น My Request (Viewer ไม่มี) */
    canMyRequest: () => is('ADMIN', 'SUPER_ADMIN'),
    /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
    canManageStaff: () => is('ADMIN', 'SUPER_ADMIN'),
    /** Super Admin จัดการบัญชี Admin */
    canManageAdmins: () => is('SUPER_ADMIN'),
    /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
    canApprove: () => is('ADMIN', 'SUPER_ADMIN'),
  }
}

export type PermissionKey = keyof ReturnType<typeof usePermission>
