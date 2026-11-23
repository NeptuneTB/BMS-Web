/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หมวดอุปกรณ์ (UPS / Battery / Chiller / ไฟฟ้า) และชนิดแบบฟอร์มตรวจ
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment/data/categories.data.ts
 *   - modules/equipment/entities/equipment.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
/** หมวดอุปกรณ์ (เมนูซ้าย) */
export enum DeviceCategory {
  Ups = 'ups',
  Battery = 'battery',
  Chiller = 'chiller',
  Electrical = 'electrical',
}

/** ชนิดฟอร์มกรอกข้อมูล: std = UPS/Battery/Chiller, trafo = หม้อแปลง, mdb = แรงต่ำ, hv = แรงสูง */
export enum FormType {
  Std = 'std',
  Trafo = 'trafo',
  Mdb = 'mdb',
  Hv = 'hv',
}
