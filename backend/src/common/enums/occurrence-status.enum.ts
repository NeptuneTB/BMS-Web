/** สถานะรอบตรวจ (Inspection Occurrence) */
export enum OccurrenceStatus {
  Planned = 'PLANNED',
  Assigned = 'ASSIGNED',
  InProgress = 'IN_PROGRESS',
  PendingApproval = 'PENDING_APPROVAL', // ส่งผลตรวจแล้ว รอ Admin อนุมัติ
  Completed = 'COMPLETED',
  Overdue = 'OVERDUE',
  Cancelled = 'CANCELLED',
  Skipped = 'SKIPPED',
}
