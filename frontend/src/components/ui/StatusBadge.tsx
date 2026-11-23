/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ป้ายสีแสดงสถานะงาน (เช่น รอดำเนินการ / เสร็จสิ้น)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - constants/status.ts
 *   - types/record.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/DayPopup.tsx
 *   - components/detail/sections/RequestSection.tsx
 *   - pages/home/UpcomingList.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { STATUS_CLASS } from '../../constants/status'
import type { RecordStatus } from '../../types/record'

type StatusBadgeProps = {
  status?: RecordStatus
}

/** ป้ายสถานะงาน */
export default function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`badge ${status ? STATUS_CLASS[status] : ''}`}>{status || '—'}</span>
}
