/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "งานซ่อม (Work Order)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** Work Order */
export interface WorkOrdersEntity {
  id: string;
  code: string;
  equipmentId: string;
  occurrenceId?: string;
  title: string;
  description: string;
  priority: string; // WorkOrderPriority
  status: string; // WorkOrderStatus
  assignedTo?: string;
  requestedBy: string;
  dueAt?: Date;
  closedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
