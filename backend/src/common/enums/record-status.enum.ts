/** สถานะงาน (Work Status) */
export enum RecordStatus {
  Pending = 'Pending',
  InProgress = 'In Progress',
  PendingConfirmation = 'Pending Confirmation', // ช่างส่งงานแล้ว รอ Admin ยืนยัน (หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้)
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}
