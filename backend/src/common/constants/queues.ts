/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ชื่อคิวงานเบื้องหลังที่ Worker ใช้ (สร้างรอบตรวจ / แจ้งเตือน / รายงาน / ไฟล์)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** ชื่อ Queue ของ BullMQ */
export const QUEUES = {
  notifications: 'notifications',
  inspectionScheduler: 'inspection-scheduler',
  reports: 'reports',
  fileProcessing: 'file-processing',
  outbox: 'outbox',
} as const;
