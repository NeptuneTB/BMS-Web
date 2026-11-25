/** สถานะ Work Order (docs/database/state-diagrams.md) */
export const WorkOrderStatus = {
  Open: 'OPEN',
  Assigned: 'ASSIGNED',
  InProgress: 'IN_PROGRESS',
  OnHold: 'ON_HOLD',
  PendingCloseApproval: 'PENDING_CLOSE_APPROVAL', // ช่างขอปิดงาน รอ Admin อนุมัติ
  Closed: 'CLOSED',
  Cancelled: 'CANCELLED',
} as const;
export type WorkOrderStatus = (typeof WorkOrderStatus)[keyof typeof WorkOrderStatus];

/** สถานะที่ยังไม่จบ */
export const OPEN_WORK_ORDER_STATUSES: WorkOrderStatus[] = [
  WorkOrderStatus.Open,
  WorkOrderStatus.Assigned,
  WorkOrderStatus.InProgress,
  WorkOrderStatus.OnHold,
  WorkOrderStatus.PendingCloseApproval,
];

/** ความเร่งด่วน */
export const WorkOrderPriority = {
  Low: 'LOW',
  Medium: 'MEDIUM',
  High: 'HIGH',
  Critical: 'CRITICAL',
} as const;
export type WorkOrderPriority = (typeof WorkOrderPriority)[keyof typeof WorkOrderPriority];
