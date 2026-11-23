/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รายชื่อสถานะงานทั้งหมด และสีของป้ายสถานะแต่ละแบบ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/record.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/RequestSection.tsx
 *   - components/ui/StatusBadge.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { RecordStatus } from '../types/record'

/** สถานะงานทั้งหมด */
export const STATUSES: RecordStatus[] = ['รอดำเนินการ', 'กำลังดำเนินการ', 'เสร็จสิ้น', 'ยกเลิก']

/** class ของป้ายสถานะ */
export const STATUS_CLASS: Record<RecordStatus, string> = {
  รอดำเนินการ: 'st-pending',
  กำลังดำเนินการ: 'st-progress',
  เสร็จสิ้น: 'st-done',
  ยกเลิก: 'st-cancel',
}
