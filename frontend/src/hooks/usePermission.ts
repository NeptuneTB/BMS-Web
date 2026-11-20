/** ตารางสิทธิ์ตามบทบาท (Perm ใน mockup) */
export function usePermission() {
  /** ช่าง + Admin แก้ไขได้ */
  function canEdit() {
    // TODO
  }
  /** Admin ลบได้ */
  function canDelete() {
    // TODO
  }
  /** ผู้ใช้ทั่วไป + Admin เห็น My Request */
  function canMyRequest() {
    // TODO
  }
  /** Admin จัดการบัญชีช่าง/ผู้ใช้ */
  function canManageStaff() {
    // TODO
  }
  /** Admin ระดับ 1 จัดการบัญชี Admin */
  function canManageAdmins() {
    // TODO
  }
  return { canEdit, canDelete, canMyRequest, canManageStaff, canManageAdmins }
}
