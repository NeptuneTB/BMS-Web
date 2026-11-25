/** สถานะ Work Order */
export const WorkOrderStatus = {
  Open: 'OPEN',
  Triaged: 'TRIAGED',
  Assigned: 'ASSIGNED',
  InProgress: 'IN_PROGRESS',
  OnHold: 'ON_HOLD',
  Completed: 'COMPLETED',
  Verified: 'VERIFIED',
  PendingCloseApproval: 'PENDING_CLOSE_APPROVAL', // ขอปิดงาน รอ Admin อนุมัติ
  Closed: 'CLOSED',
  Cancelled: 'CANCELLED',
} as const;
export type WorkOrderStatus = (typeof WorkOrderStatus)[keyof typeof WorkOrderStatus];

/** ความเร่งด่วน */
export const WorkOrderPriority = {
  Low: 'LOW',
  Medium: 'MEDIUM',
  High: 'HIGH',
  Critical: 'CRITICAL',
} as const;
export type WorkOrderPriority = (typeof WorkOrderPriority)[keyof typeof WorkOrderPriority];
