/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แบบฟอร์มข้อมูล (DTO) ของ "อุปกรณ์" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร ชนิดอะไร
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment/equipment.controller.ts
 * ── จบคู่มือไฟล์ ──
 */
/** แก้ไขรายละเอียดอุปกรณ์ */
export class UpdateEquipmentDto {
  model?: string;
  sn?: string;
  location?: string;
}
