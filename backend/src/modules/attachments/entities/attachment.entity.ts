/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/entities/record.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
/** ไฟล์แนบ (รูป / เอกสาร) ของรายการ */
export interface Attachment {
  id: string;
  recordId: string;
  kind: 'image' | 'file';
  name: string;
  mime: string;
  size: number;
  path: string; // ตำแหน่งไฟล์ใน UPLOAD_DIR / storage
  uploadedBy: string;
  uploadedAt: number;
}
