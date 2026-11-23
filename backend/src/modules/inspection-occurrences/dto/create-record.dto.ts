/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูล (DTO) ของ "รอบตรวจ / Request / ปฏิทิน" —
 *   กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/my-requests.controller.ts
 *   - modules/inspection-occurrences/records.controller.ts
 * ── จบคู่มือไฟล์ ──
 */
/** เพิ่ม Request (หน้า My Request: Date / Device / Device Name / Service / Location / Description) */
export class CreateRecordDto {
  deviceId: string;
  date: string;
  service?: string;
  location?: string;
  description?: string;
  status?: string;
}
