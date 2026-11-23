/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตารางสิทธิ์ตามบทบาทฝั่ง backend (ใครแก้ได้ ใครลบได้ ใครอนุมัติได้) —
 *   ใช้ตัดสินจริงว่าคำขอนั้นทำได้หรือไม่
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/users/entities/user.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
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
  /** Viewer + Admin + Super Admin เห็น My Request */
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
