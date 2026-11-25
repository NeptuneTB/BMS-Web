/** ชนิดแจ้งเตือนในกระดิ่ง — กฎของแต่ละชนิดอยู่ในตาราง notification_rules */
export const NotificationType = {
  DueSoon: 'DUE_SOON',
  Overdue: 'OVERDUE',
  PendingConfirmation: 'PENDING_CONFIRMATION',
  ScheduleChangeRequested: 'SCHEDULE_CHANGE_REQUESTED',
  ScheduleChangeReviewed: 'SCHEDULE_CHANGE_REVIEWED',
  WorkOrderAssigned: 'WORK_ORDER_ASSIGNED',
  WorkOrderCloseRequested: 'WORK_ORDER_CLOSE_REQUESTED',
  WorkOrderReviewed: 'WORK_ORDER_REVIEWED',
} as const;
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
