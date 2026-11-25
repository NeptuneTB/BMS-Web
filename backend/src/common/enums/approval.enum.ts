/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
export const ApprovalStatus = {
  Pending: 'PENDING',
  Approved: 'APPROVED',
  Rejected: 'REJECTED',
} as const;
export type ApprovalStatus = (typeof ApprovalStatus)[keyof typeof ApprovalStatus];

/** คำขอเปลี่ยนกำหนดรอบตรวจที่ Technician ส่งให้ Admin อนุมัติ */
export const ScheduleChangeType = {
  Postpone: 'POSTPONE', // เลื่อนกำหนด
  Skip: 'SKIP', // ข้ามรอบ
} as const;
export type ScheduleChangeType = (typeof ScheduleChangeType)[keyof typeof ScheduleChangeType];
