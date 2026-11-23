/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สถานะของ Request ตาม mockup (รอดำเนินการ / กำลังทำ / เสร็จ / ยกเลิก)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/entities/record.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
/** สถานะงาน (Work Status) */
export enum RecordStatus {
  Pending = 'Pending',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}
