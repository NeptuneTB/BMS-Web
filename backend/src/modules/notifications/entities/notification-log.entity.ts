/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** แถวใน notification_logs */
export interface NotificationLog {
  id: string;
  notificationId: string;
  channel: 'IN_APP'; // แจ้งเตือนผ่านกระดิ่งบนเว็บเท่านั้น
  status: 'SENT' | 'FAILED';
  attempt: number;
  error?: string;
  idempotencyKey: string;
  createdAt: Date;
}
