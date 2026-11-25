import type { Equipment } from '../../generated/prisma/client.ts';
import { ymd } from '../../common/utils/date.util.ts';

/** ข้อความภาษาไทยในรายงาน (ชุดเดียวกับ frontend/src/api/status-codes.ts) */
export const RECORD_STATUS_TH: Record<string, string> = {
  PENDING: 'รอดำเนินการ',
  IN_PROGRESS: 'กำลังดำเนินการ',
  PENDING_CONFIRMATION: 'รอการยืนยัน',
  COMPLETED: 'เสร็จสิ้น',
  CANCELLED: 'ยกเลิก',
  SKIPPED: 'ข้ามรอบ',
};
export const WO_STATUS_TH: Record<string, string> = {
  OPEN: 'เปิดงาน',
  ASSIGNED: 'มอบหมายแล้ว',
  IN_PROGRESS: 'กำลังดำเนินการ',
  ON_HOLD: 'พักงาน',
  PENDING_CLOSE_APPROVAL: 'รออนุมัติปิดงาน',
  CLOSED: 'ปิดงาน',
  CANCELLED: 'ยกเลิก',
};
export const PRIORITY_TH: Record<string, string> = {
  LOW: 'ต่ำ',
  MEDIUM: 'กลาง',
  HIGH: 'สูง',
  CRITICAL: 'สำคัญ',
};
export const CAT_LABEL: Record<string, string> = {
  ups: 'UPS',
  battery: 'Battery',
  chiller: 'Chiller',
  electrical: 'Electrical System',
};
export const RECURRENCE_TH: Record<string, string> = {
  DAY: 'วัน',
  WEEK: 'สัปดาห์',
  MONTH: 'เดือน',
  YEAR: 'ปี',
};
export const MONTH_TH = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];

/** วันที่แบบเดียวกับหน้าเว็บ: DD-MM-YYYY */
export const fmtDate = (d: Date | null | undefined) =>
  d ? ymd(d).split('-').reverse().join('-') : '';

/** วันเวลาไทย DD-MM-YYYY HH:mm */
export function fmtDateTime(d: Date | null | undefined) {
  if (!d) return '';
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(d);
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? '';
  return `${v('day')}-${v('month')}-${v('year')} ${v('hour')}:${v('minute')}`;
}

export const devLabel = (d: Pick<Equipment, 'name' | 'tag'>) =>
  d.tag ? `${d.name} (${d.tag})` : d.name;
