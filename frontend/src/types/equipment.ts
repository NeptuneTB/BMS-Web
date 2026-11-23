/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลอุปกรณ์แบบทะเบียนเต็ม (ตาม architecture) และสถานะอุปกรณ์เป็นภาษาไทย (ใช้งาน / ไม่ใช้งาน /
 *   อยู่ระหว่างซ่อม / ปลดระวาง)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
export type EquipmentStatus =
  | 'ใช้งาน'          // ACTIVE
  | 'ไม่ใช้งาน'       // INACTIVE
  | 'อยู่ระหว่างซ่อม' // UNDER_MAINTENANCE
  | 'ปลดระวาง'       // RETIRED

/** อุปกรณ์ (ทะเบียน) */
export interface Equipment {
  id: string
  code: string
  name: string
  categoryId: string
  typeId: string
  modelId?: string
  serialNumber?: string
  /** ตำแหน่งติดตั้ง (ข้อความ — ไม่มีตารางอาคาร/สถานที่) */
  location: string
  installedAt?: string
  warrantyUntil?: string
  criticality?: string
  status: EquipmentStatus
}
