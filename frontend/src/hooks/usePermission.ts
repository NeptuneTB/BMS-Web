import { env } from '../config/env'
import { DEFAULT_PERMISSIONS, type Permission } from '../types/permission'
import { useAuth } from './useAuth'

/**
 * สิทธิ์ของผู้ใช้ปัจจุบัน — ใช้ซ่อน/แสดงเมนูและปุ่มเพื่อ UX เท่านั้น (backend ตรวจซ้ำทุกครั้ง)
 * ระบบจริง: สิทธิ์มากับบัญชีจาก backend (ตาราง role_permissions — Super Admin ปรับได้ที่ Settings)
 */
export function usePermission() {
  const { user: u } = useAuth()
  // ช่วงยังไม่เปิดระบบล็อกอิน (ข้อมูลจำลอง + VITE_AUTH_ENABLED=false) ให้เห็นทุกเมนู/ทุกปุ่ม
  const all = !env.authEnabled
  const perms = new Set<Permission>(u?.permissions ?? (u ? DEFAULT_PERMISSIONS[u.role] : []))
  const has = (...p: Permission[]) => all || p.some((x) => perms.has(x))
  return {
    has,
    /** แก้ไข Request / แบบฟอร์มตรวจ / ลายเซ็น / ไฟล์แนบ */
    canEdit: () => has('records.edit'),
    /** ส่งงานเป็น รอการยืนยัน */
    canSubmit: () => has('records.submit'),
    /** ลบ Request */
    canDelete: () => has('records.delete'),
    /** My Request (Viewer ไม่มี) */
    canMyRequest: () => has('records.myRequest'),
    /** จัดการบัญชี Technician / Viewer */
    canManageStaff: () => has('users.manageStaff'),
    /** จัดการบัญชี Admin / Super Admin */
    canManageAdmins: () => has('users.manageAdmins'),
    /** ยืนยัน / ส่งกลับงาน, ตั้ง เสร็จสิ้น, เปลี่ยนวันที่ของรอบโดยตรง */
    canApprove: () => has('records.approve'),
    /** ขอเลื่อน / ข้ามรอบ */
    canRequestSchedule: () => has('schedule.request'),
    /** อนุมัติคำขอเลื่อน / ข้ามรอบ */
    canReviewSchedule: () => has('schedule.review'),
    canCreateWorkOrder: () => has('workOrders.create'),
    canWorkOnWorkOrder: () => has('workOrders.work'),
    canManageWorkOrders: () => has('workOrders.manage'),
    canViewDashboard: () => has('dashboard.view'),
    canExportReports: () => has('reports.export'),
    canNotificationRules: () => has('settings.notifications'),
    canManageRoles: () => has('settings.roles'),
    /** เข้าหน้า Settings ได้ (มีอย่างน้อยหนึ่งแท็บ) */
    canSettings: () => has('settings.notifications', 'settings.roles'),
  }
}

export type PermissionKey = Exclude<keyof ReturnType<typeof usePermission>, 'has'>
