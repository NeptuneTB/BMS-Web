import type { Role } from '../enums/role.enum.ts';

/** กลุ่มบทบาทตามตารางสิทธิ์ (docs/requirements/role-permission-matrix.md) — ใช้กับ @Roles(...) */
export const Perm = {
  /** Technician + Admin + Super Admin แก้ไขข้อมูลได้ */
  canEdit: ['TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'] as Role[],
  /** เฉพาะ Admin / Super Admin ลบรายการได้ */
  canDelete: ['ADMIN', 'SUPER_ADMIN'] as Role[],
  /** เฉพาะ Admin + Super Admin เห็น My Request (Viewer ไม่มี) */
  canMyRequest: ['ADMIN', 'SUPER_ADMIN'] as Role[],
  /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
  canManageStaff: ['ADMIN', 'SUPER_ADMIN'] as Role[],
  /** เฉพาะ Super Admin จัดการบัญชี Admin */
  canManageAdmins: ['SUPER_ADMIN'] as Role[],
  /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
  canApprove: ['ADMIN', 'SUPER_ADMIN'] as Role[],
};

/** บทบาทเป้าหมายที่ผู้ใช้บทบาทนี้จัดการบัญชีได้ */
export function manageableRoles(actor: Role): Role[] {
  if (actor === 'SUPER_ADMIN')
    return ['SUPER_ADMIN', 'ADMIN', 'TECHNICIAN', 'VIEWER'];
  if (actor === 'ADMIN') return ['TECHNICIAN', 'VIEWER'];
  return [];
}
