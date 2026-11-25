/** สถานะงาน (Work Status) */
export const RecordStatus = {
  Pending: 'PENDING',
  InProgress: 'IN_PROGRESS',
  PendingConfirmation: 'PENDING_CONFIRMATION', // ช่างส่งงานแล้ว รอ Admin ยืนยัน (หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้)
  Completed: 'COMPLETED',
  Cancelled: 'CANCELLED',
} as const;
export type RecordStatus = (typeof RecordStatus)[keyof typeof RecordStatus];
