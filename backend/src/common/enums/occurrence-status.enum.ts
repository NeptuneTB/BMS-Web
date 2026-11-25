/** สถานะรอบตรวจ (Inspection Occurrence) */
export const OccurrenceStatus = {
  Planned: 'PLANNED',
  Assigned: 'ASSIGNED',
  InProgress: 'IN_PROGRESS',
  PendingApproval: 'PENDING_APPROVAL', // ส่งผลตรวจแล้ว รอ Admin อนุมัติ
  Completed: 'COMPLETED',
  Overdue: 'OVERDUE',
  Cancelled: 'CANCELLED',
  Skipped: 'SKIPPED',
} as const;
export type OccurrenceStatus = (typeof OccurrenceStatus)[keyof typeof OccurrenceStatus];
