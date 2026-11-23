/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สถานะและความเร่งด่วนของงานซ่อม (Work Order)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** สถานะ Work Order */
export enum WorkOrderStatus {
  Open = 'OPEN',
  Triaged = 'TRIAGED',
  Assigned = 'ASSIGNED',
  InProgress = 'IN_PROGRESS',
  OnHold = 'ON_HOLD',
  Completed = 'COMPLETED',
  Verified = 'VERIFIED',
  PendingCloseApproval = 'PENDING_CLOSE_APPROVAL', // ขอปิดงาน รอ Admin อนุมัติ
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
