/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สถานะอุปกรณ์ (ใช้งาน / ไม่ใช้งาน / อยู่ระหว่างซ่อม / ปลดระวาง)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** สถานะอุปกรณ์ */
export enum EquipmentStatus {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  UnderMaintenance = 'UNDER_MAINTENANCE',
  Retired = 'RETIRED',
}
