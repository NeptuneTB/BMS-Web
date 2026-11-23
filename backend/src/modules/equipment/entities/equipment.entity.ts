/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปร่างข้อมูลของ "อุปกรณ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ใช้ร่วมกันในโมดูล
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/enums/device-category.enum.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/equipment/data/equipment.data.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { DeviceCategory, FormType } from '../../../common/enums/device-category.enum.ts';

/** อุปกรณ์ 1 ตัว (UPS 1, Battery 2, หม้อแปลง 1 ฯลฯ) */
export interface Equipment {
  id: string; // เช่น ups-1, elec-3
  cat: DeviceCategory;
  name: string;
  tag?: string; // ป้ายแยกชื่อซ้ำ เช่น FCU-01
  form: FormType;
  hasDetail: boolean; // มีแถว Model / S/N หรือไม่
  model: string;
  sn: string;
  location: string;
}
