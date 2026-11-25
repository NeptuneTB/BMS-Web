import { appConfig } from '../../config/app.config.ts';

/** เติม 0 ข้างหน้าให้ครบ 2 หลัก */
export function pad2(n: number) {
  return String(n).padStart(2, '0');
}

/** วันที่ (คอลัมน์ @db.Date — เก็บเป็นเที่ยงคืน UTC) -> 'YYYY-MM-DD' */
export function ymd(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** 'YYYY-MM-DD' -> Date (เที่ยงคืน UTC) สำหรับคอลัมน์ @db.Date */
export function parseYmd(s: string) {
  return new Date(`${s}T00:00:00.000Z`);
}

/** วันนี้ตามเวลาไทย (Asia/Bangkok) ในรูป 'YYYY-MM-DD' */
export function todayStr(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: appConfig.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** จำนวนวันจากวันนี้ (เวลาไทย) ถึงวันที่กำหนด — ติดลบ = ผ่านมาแล้ว */
export function diffDaysFromToday(s: string, now = new Date()) {
  return Math.round(
    (parseYmd(s).getTime() - parseYmd(todayStr(now)).getTime()) / 86400000,
  );
}

/** ตรวจรูปแบบ 'YYYY-MM-DD' และเป็นวันที่จริง */
export function isYmd(s: unknown): s is string {
  return (
    typeof s === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    ymd(parseYmd(s)) === s
  );
}
