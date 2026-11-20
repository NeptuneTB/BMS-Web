import { env } from '../config/env'
import { useAuth } from './useAuth'

/** ตารางสิทธิ์ตามบทบาท (Perm ใน mockup) — ซ่อนปุ่มเพื่อ UX เท่านั้น backend ต้องตรวจซ้ำ */
export function usePermission() {
  const { user: u } = useAuth()
  // ช่วงยังไม่เปิดระบบล็อกอิน (VITE_AUTH_ENABLED=false) ให้เห็นทุกเมนู/ทุกปุ่ม
  const all = !env.authEnabled
  return {
    /** ช่าง + Admin แก้ไขได้ */
    canEdit: () => all || (!!u && (u.role === 'tech' || u.role === 'admin')),
    /** Admin ลบได้ */
    canDelete: () => all || (!!u && u.role === 'admin'),
    /** ผู้ใช้ทั่วไป + Admin เห็น My Request */
    canMyRequest: () => all || (!!u && (u.role === 'user' || u.role === 'admin')),
    /** Admin จัดการบัญชีช่าง/ผู้ใช้ */
    canManageStaff: () => all || (!!u && u.role === 'admin'),
    /** Admin ระดับ 1 จัดการบัญชี Admin */
    canManageAdmins: () => all || (!!u && u.role === 'admin' && u.level === 1),
  }
}

export type PermissionKey = keyof ReturnType<typeof usePermission>
