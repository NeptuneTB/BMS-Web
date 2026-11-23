/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตรวจว่าการเปลี่ยนสถานะถูกลำดับ (เช่น ห้ามข้ามจาก 'เปิดงาน' ไป 'ปิดงาน' โดยไม่ผ่านการอนุมัติ)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** ตรวจการเปลี่ยนสถานะ Inspection Occurrence ตาม state machine */
export function assertOccurrenceTransition(from: string, to: string) {
  // TODO
}

/** ตรวจการเปลี่ยนสถานะ Work Order ตาม state machine */
export function assertWorkOrderTransition(from: string, to: string) {
  // TODO
}
