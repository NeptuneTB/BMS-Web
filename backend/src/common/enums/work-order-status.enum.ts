/** สถานะ Work Order */
export enum WorkOrderStatus {
  Open = 'OPEN',
  Triaged = 'TRIAGED',
  Assigned = 'ASSIGNED',
  InProgress = 'IN_PROGRESS',
  OnHold = 'ON_HOLD',
  Completed = 'COMPLETED',
  Verified = 'VERIFIED',
  Closed = 'CLOSED',
  Cancelled = 'CANCELLED',
}

/** ความเร่งด่วน */
export enum WorkOrderPriority {
  Low = 'LOW',
  Medium = 'MEDIUM',
  High = 'HIGH',
  Critical = 'CRITICAL',
}
