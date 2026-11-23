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
