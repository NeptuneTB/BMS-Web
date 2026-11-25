import * as S from '@bms/shared';
import { ymd } from '../../common/utils/date.util.ts';

// ข้อความไทยชุดเดียวกับหน้าเว็บ (@bms/shared) — พิมพ์เป็น Record<string, string> เพื่อใช้กับค่าจากฐานข้อมูลตรง ๆ
export const RECORD_STATUS_TH: Record<string, string> = S.RECORD_STATUS_TH;
export const WO_STATUS_TH: Record<string, string> = S.WO_STATUS_TH;
export const PRIORITY_TH: Record<string, string> = S.WO_PRIORITY_TH;
export const RECURRENCE_TH: Record<string, string> = S.RECURRENCE_UNIT_TH;
export const { catLabel, devLabel, MONTH_TH } = S;

/** วันที่แบบเดียวกับหน้าเว็บ: DD-MM-YYYY */
export const fmtDate = (d: Date | null | undefined) =>
  d ? S.fmtDate(ymd(d)) : '';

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
