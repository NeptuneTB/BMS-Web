/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สถานะของรอบตรวจ (วางแผนแล้ว / กำลังทำ / รออนุมัติ / เสร็จ / เลยกำหนด ฯลฯ)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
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
