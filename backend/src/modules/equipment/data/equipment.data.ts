/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่ออุปกรณ์ตั้งต้น (ยกมาจาก mockup) — ยังเป็น TODO
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/equipment/entities/equipment.entity.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { Equipment } from '../entities/equipment.entity.ts';

/** รายการอุปกรณ์ทั้งหมด: UPS (2) / Battery (4) / Chiller (7) / Electrical (4) — ใส่ข้อมูลจาก DEVICES ใน mockup */
export const DEVICES: Equipment[] = [
  // TODO: ups-1, ups-2
  // TODO: battery-1 .. battery-4
  // TODO: chiller-1 .. chiller-7
  // TODO: elec-1 (mdb), elec-2 (hv), elec-3, elec-4 (trafo)
];
