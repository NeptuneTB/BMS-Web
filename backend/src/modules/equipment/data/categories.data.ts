/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่อหมวดอุปกรณ์ตั้งต้น (ยกมาจาก mockup)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/enums/device-category.enum.ts
 * ── จบคู่มือไฟล์ ──
 */
import { DeviceCategory } from '../../../common/enums/device-category.enum.ts';

/** หมวดอุปกรณ์ในเมนูซ้าย */
export const CATEGORIES = [
  { key: DeviceCategory.Ups, label: 'UPS' },
  { key: DeviceCategory.Battery, label: 'Battery' },
  { key: DeviceCategory.Chiller, label: 'Chiller' },
  { key: DeviceCategory.Electrical, label: 'Electrical System' },
];
