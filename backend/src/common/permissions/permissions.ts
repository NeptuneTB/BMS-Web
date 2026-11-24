import type { User } from '../../modules/users/entities/user.entity.ts';

/** ตารางสิทธิ์ตามบทบาท (เทียบ Perm ใน mockup) */
export const Perm = {
  /** Technician + Admin + Super Admin แก้ไขข้อมูลได้ */
  canEdit(user: User | null) {
    // TODO
  },
  /** เฉพาะ Admin / Super Admin ลบรายการได้ */
  canDelete(user: User | null) {
    // TODO
  },
  /** เฉพาะ Admin + Super Admin เห็น My Request (Viewer ไม่มี) */
  canMyRequest(user: User | null) {
    // TODO
  },
  /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
  canManageStaff(user: User | null) {
    // TODO
  },
  /** เฉพาะ Super Admin จัดการบัญชี Admin */
  canManageAdmins(user: User | null) {
    // TODO
  },
  /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
  canApprove(user: User | null) {
    // TODO
  },
};
