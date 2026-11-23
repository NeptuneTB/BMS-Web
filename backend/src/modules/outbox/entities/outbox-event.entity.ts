/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "คิวงานเบื้องหลัง (Outbox)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง
 *   ใช้ร่วมกันในโมดูล
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** แถวใน outbox_events */
export interface OutboxEvent {
  id: string;
  type: string;
  payload: unknown;
  idempotencyKey: string;
  status: 'PENDING' | 'DISPATCHED' | 'FAILED';
  attempts: number;
  lastError?: string;
  createdAt: Date;
  dispatchedAt?: Date;
}
