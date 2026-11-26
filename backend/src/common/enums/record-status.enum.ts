/** สถานะงาน (Work Status) */
export const RecordStatus = {
  Pending: 'PENDING',
  InProgress: 'IN_PROGRESS',
  PendingConfirmation: 'PENDING_CONFIRMATION',
  Completed: 'COMPLETED',
  Cancelled: 'CANCELLED',
  Skipped: 'SKIPPED',
} as const;
export type RecordStatus = (typeof RecordStatus)[keyof typeof RecordStatus];

/** สถานะที่ยังต้องทำงาน (นับเป็นงานค้าง / ใช้แจ้งเตือนใกล้ถึงกำหนด / เลยกำหนด) */
export const OPEN_RECORD_STATUSES: RecordStatus[] = [
  RecordStatus.Pending,
  RecordStatus.InProgress,
];
/** สถานะปิดรอบแล้ว → สร้างรอบถัดไป (ถ้าตั้งรอบไว้) */
export const CLOSED_ROUND_STATUSES: RecordStatus[] = [
  RecordStatus.Completed,
  RecordStatus.Skipped,
];
