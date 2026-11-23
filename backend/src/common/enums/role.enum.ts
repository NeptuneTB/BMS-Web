/**
 * บทบาทผู้ใช้ (ADR-0002)
 * mockup เดิม: admin L1 → SuperAdmin, admin L2 → Admin, tech → Technician, user → Viewer
 */
export enum Role {
  SuperAdmin = 'SUPER_ADMIN', // จัดการบัญชีได้ทุกบทบาท รวม Admin คนอื่น
  Admin = 'ADMIN', // จัดการบัญชีช่าง/ผู้ใช้ทั่วไป + อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order
  Technician = 'TECHNICIAN', // กรอกผลตรวจ + ส่งคำขอเลื่อน/ข้ามรอบ
  Viewer = 'VIEWER', // ดูอย่างเดียว + My Request
}
