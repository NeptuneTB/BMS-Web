/**
 * ชนิด event ใน outbox_events และข้อมูลที่แนบไป
 * เขียนใน transaction เดียวกับการเปลี่ยนแปลงข้อมูล → Worker ส่งเข้า BullMQ → processor ทำงานต่อ (สร้างแจ้งเตือน / สร้างรอบถัดไป)
 */
export interface OutboxPayloads {
  /** ช่างส่งงาน → แจ้ง Admin ว่ามีงาน รอการยืนยัน */
  'request.submitted': { requestId: string; actor: string };
  /** รอบตรวจปิดแล้ว (เสร็จสิ้น / ข้ามรอบ) → สร้างรอบถัดไปถ้าตั้งรอบไว้ */
  'request.round-closed': { requestId: string };
  'schedule-change.requested': { changeId: string };
  'schedule-change.reviewed': { changeId: string };
  'work-order.assigned': { workOrderId: string; assignedToId: string };
  'work-order.close-requested': { workOrderId: string };
  /** Admin อนุมัติปิด / ส่งกลับ / ยกเลิก */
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
