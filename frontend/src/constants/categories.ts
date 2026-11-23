/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่อหมวดอุปกรณ์ในเมนูซ้าย: UPS, Battery, Chiller, Electrical System
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/device.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - mocks/handlers.ts
 *   - pages/my-request/AddRequestForm.tsx
 *   - utils/labels.ts
 * ── จบคู่มือไฟล์ ──
 */
import type { DeviceCategory } from '../types/device'

/** หมวดอุปกรณ์ในเมนูซ้าย */
export const CATEGORIES: { key: DeviceCategory; label: string }[] = [
  { key: 'ups', label: 'UPS' },
  { key: 'battery', label: 'Battery' },
  { key: 'chiller', label: 'Chiller' },
  { key: 'electrical', label: 'Electrical System' },
]
