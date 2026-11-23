/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวช่วยเรื่องวันที่: จัดรูปแบบวันที่ให้อ่านง่าย (เช่น 24-11-2026) และคำนวณจำนวนวันจากวันนี้
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/CalendarModal.tsx
 *   - components/calendar/DayPopup.tsx
 *   - components/detail/DetailHeader.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/DuplicateDialog.tsx
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/sections/PersonSection.tsx
 *   - components/layout/NotificationBell.tsx
 *   - mocks/handlers.ts
 *   - mocks/seed.ts
 *   - pages/home/UpcomingList.tsx
 *   - pages/my-request/AddRequestForm.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** เติม 0 ให้ครบ 2 หลัก */
export function pad2(n: number) {
  return String(n).padStart(2, '0')
}

/** Date -> 'YYYY-MM-DD' */
export function ymd(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

/** วันนี้ในรูป 'YYYY-MM-DD' */
export function todayStr() {
  return ymd(new Date())
}

/** 'YYYY-MM-DD' -> 'DD-MM-YYYY' (ตามแบบ) */
export function fmtDate(s?: string) {
  return s ? s.split('-').reverse().join('-') : ''
}

/** 'YYYY-MM-DD' -> Date */
export function parseYmd(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
