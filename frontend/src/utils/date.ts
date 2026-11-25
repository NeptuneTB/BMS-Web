/*
 * วันที่ฝั่งหน้าเว็บใช้เวลาของเครื่องผู้ใช้ (ช่องเลือกวันที่ / ปฏิทิน) — ต่างจาก backend ที่ใช้ UTC กับคอลัมน์ @db.Date
 * จึงไม่รวมกับ backend/src/common/utils/date.util.ts (มีแค่ fmtDate ที่เป็นข้อความล้วนอยู่ใน @bms/shared)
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

/** 'YYYY-MM-DD' -> 'DD-MM-YYYY' (ตามแบบ) — ชุดเดียวกับ backend */
export { fmtDate } from '@bms/shared'

/** 'YYYY-MM-DD' -> Date */
export function parseYmd(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
