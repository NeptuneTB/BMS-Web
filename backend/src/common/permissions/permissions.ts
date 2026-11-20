import type { Account } from '../../modules/accounts/entities/account.entity.js';

/** ตารางสิทธิ์ตามบทบาท (เทียบ Perm ใน mockup) */
export const Perm = {
  /** ช่าง + Admin แก้ไขข้อมูลได้ */
  canEdit(user: Account | null) {
    // TODO
  },
  /** เฉพาะ Admin ลบรายการได้ */
  canDelete(user: Account | null) {
    // TODO
  },
  /** ผู้ใช้ทั่วไป + Admin เห็น My Request */
  canMyRequest(user: Account | null) {
    // TODO
  },
  /** Admin ทุกระดับจัดการบัญชีช่าง/ผู้ใช้ */
  canManageStaff(user: Account | null) {
    // TODO
  },
  /** เฉพาะ Admin ระดับ 1 จัดการบัญชี Admin */
  canManageAdmins(user: Account | null) {
    // TODO
  },
};
