/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่อบทบาทผู้ใช้ 4 แบบ: SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER
 *   พร้อมคำอธิบายว่าแต่ละบทบาททำอะไรได้
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - common/decorators/roles.decorator.ts
 *   - modules/users/dto/create-user.dto.ts
 *   - modules/users/dto/update-user.dto.ts
 *   - modules/users/entities/user.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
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
