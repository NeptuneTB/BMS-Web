/**
 * บทบาทผู้ใช้ (ADR-0002)
 * mockup เดิม: admin L1 → SuperAdmin, admin L2 → Admin, tech → Technician, user → Viewer
 */
export const Role = {
  SuperAdmin: 'SUPER_ADMIN', // ทำได้ทุกอย่างของ Admin + จัดการบัญชี Admin คนอื่น
  Admin: 'ADMIN', // จัดการบัญชีช่าง/ผู้ใช้ทั่วไป + My Request (แจ้งงาน) + อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order
  Technician: 'TECHNICIAN', // กรอกผลตรวจ + ส่งคำขอเลื่อน/ข้ามรอบ
  Viewer: 'VIEWER', // ดูข้อมูลอย่างเดียว (ไม่มี My Request / แจ้งงานไม่ได้)
} as const;
export type Role = (typeof Role)[keyof typeof Role];
