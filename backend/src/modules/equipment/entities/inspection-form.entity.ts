/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลหัวข้อในแบบฟอร์มตรวจไฟฟ้า
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment/data/forms/form-hv.data.ts
 *   - modules/equipment/data/forms/form-mdb.data.ts
 *   - modules/equipment/data/forms/form-trafo.data.ts
 * ── จบคู่มือไฟล์ ──
 */
/** ชนิดช่องในฟอร์มตรวจสอบไฟฟ้า */
export type InspectionFieldKind = 'status' | 'header' | 'options' | 'text' | 'ohm';

/** หัวข้อตรวจสอบ 1 แถว */
export interface InspectionField {
  k: string;
  label: string;
  kind: InspectionFieldKind;
  level?: number; // ย่อหน้า
  opts?: string[];
  other?: boolean; // มีช่อง "อื่น ๆ"
  cols?: number;
}
