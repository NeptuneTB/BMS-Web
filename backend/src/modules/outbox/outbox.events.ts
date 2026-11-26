/**
 * ชนิด event ใน outbox_events และข้อมูลที่แนบไป
 * เขียนใน transaction เดียวกับการเปลี่ยนแปลงข้อมูล → Worker ส่งเข้า BullMQ → processor ทำงานต่อ (สร้างแจ้งเตือน / สร้างรอบถัดไป)
 */
export interface OutboxPayloads {
  'request.submitted': { requestId: string; actor: string };
  'request.round-closed': { requestId: string };
  'schedule-change.requested': { changeId: string };
  'schedule-change.reviewed': { changeId: string };
  'work-order.assigned': { workOrderId: string; assignedToId: string };
  'work-order.close-requested': { workOrderId: string };
  'work-order.reviewed': { workOrderId: string; result: 'CLOSED' | 'REJECTED' | 'CANCELLED' };
}

export type OutboxEventType = keyof OutboxPayloads;
export const OUTBOX_EVENT_TYPES = [
  'request.submitted',
  'request.round-closed',
  'schedule-change.requested',
  'schedule-change.reviewed',
  'work-order.assigned',
  'work-order.close-requested',
  'work-order.reviewed',
] as const satisfies OutboxEventType[];
