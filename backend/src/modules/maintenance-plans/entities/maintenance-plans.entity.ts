/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "แผนบำรุงรักษา" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** แผนบำรุงรักษา */
export interface MaintenancePlansEntity {
  id: string;
  equipmentId: string;
  templateId: string;
  recurrenceType: string;
  interval: number;
  basis: string; // FIXED | COMPLETION_BASED
  effectiveFrom: Date;
  assignedTeamId?: string;
  assignedUserId?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
