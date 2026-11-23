/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลแผนบำรุงรักษาและชนิดรอบตรวจ (ทุก N วัน / รายสัปดาห์ / รายเดือน / รายปี)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** ชนิดรอบตรวจ — ผู้สร้างเลือกเอง; รอบถัดไปนับจากวันที่กำหนดไว้เสมอ */
export type RecurrenceType =
  | 'ทุก N วัน'   // EVERY_N_DAYS
  | 'รายสัปดาห์' // WEEKLY
  | 'รายเดือน'   // MONTHLY
  | 'รายปี'      // YEARLY
  | 'กำหนดเอง'   // CUSTOM

/** แผนบำรุงรักษา */
export interface MaintenancePlan {
  id: string
  equipmentId: string
  templateId: string
  recurrenceType: RecurrenceType
  interval: number
  effectiveFrom: string
  assignedUserId?: string
  assignedTeamId?: string
  active: boolean
}
