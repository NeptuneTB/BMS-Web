/** สถานะรอบตรวจ (Inspection Occurrence) */
export enum OccurrenceStatus {
  Planned = 'PLANNED',
  Assigned = 'ASSIGNED',
  InProgress = 'IN_PROGRESS',
  Completed = 'COMPLETED',
  Overdue = 'OVERDUE',
  Cancelled = 'CANCELLED',
  Skipped = 'SKIPPED',
}
