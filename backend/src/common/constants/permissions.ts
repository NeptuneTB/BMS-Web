/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่อสิทธิ์ทั้งหมดในระบบ (เช่น ดูอุปกรณ์ แก้อุปกรณ์) ใช้ร่วมกับตัวตรวจสิทธิ์
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** รายการ permission ทั้งหมด (resource:action) — กำหนด Permission Matrix จริงกับองค์กร */
export const PERMISSIONS = {
  // TODO: equipment:read, equipment:write, inspections:record, work-orders:assign, reports:export, users:manage ...
} as const;
