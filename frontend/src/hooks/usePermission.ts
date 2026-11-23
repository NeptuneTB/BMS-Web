/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตารางสิทธิ์ตามบทบาท — ตอบคำถามว่าผู้ใช้คนนี้แก้ไขได้ไหม ลบได้ไหม จัดการบัญชีได้ไหม อนุมัติได้ไหม
 *   (Super Admin / Admin / Technician / Viewer) ใช้ซ่อนหรือแสดงปุ่ม
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - hooks/useAuth.ts
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/ProtectedRoute.tsx
 *   - components/detail/DetailHeader.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/layout/Sidebar.tsx
 * ── จบคู่มือไฟล์ ──
 */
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
    /** Viewer + Admin + Super Admin เห็น My Request */
    canMyRequest: () => is('VIEWER', 'ADMIN', 'SUPER_ADMIN'),
    /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
    canManageStaff: () => is('ADMIN', 'SUPER_ADMIN'),
    /** Super Admin จัดการบัญชี Admin */
    canManageAdmins: () => is('SUPER_ADMIN'),
    /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
    canApprove: () => is('ADMIN', 'SUPER_ADMIN'),
  }
}

export type PermissionKey = keyof ReturnType<typeof usePermission>
