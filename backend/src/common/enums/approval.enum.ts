/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สถานะการอนุมัติ (รออนุมัติ / อนุมัติ / ไม่อนุมัติ) และชนิดคำขอเปลี่ยนกำหนด (เลื่อน / ข้ามรอบ)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
export enum ApprovalStatus {
  Pending = 'PENDING',
  Approved = 'APPROVED',
  Rejected = 'REJECTED',
}

/** คำขอเปลี่ยนกำหนดรอบตรวจที่ Technician ส่งให้ Admin อนุมัติ */
export enum ScheduleChangeType {
  Postpone = 'POSTPONE', // เลื่อนกำหนด
  Skip = 'SKIP', // ข้ามรอบ
}
