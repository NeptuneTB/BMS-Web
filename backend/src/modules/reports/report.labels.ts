import * as S from '@bms/shared';
import { ymd } from '../../common/utils/date.util.ts';

// ข้อความไทยชุดเดียวกับหน้าเว็บ (@bms/shared) — พิมพ์เป็น Record<string, string> เพื่อใช้กับค่าจากฐานข้อมูลตรง ๆ
export const RECORD_STATUS_TH: Record<string, string> = S.RECORD_STATUS_TH;
export const WO_STATUS_TH: Record<string, string> = S.WO_STATUS_TH;
export const PRIORITY_TH: Record<string, string> = S.WO_PRIORITY_TH;
export const RECURRENCE_TH: Record<string, string> = S.RECURRENCE_UNIT_TH;
export const { catLabel, devLabel, MONTH_TH, toBE } = S;

/** วันที่แบบเดียวกับหน้าเว็บ: DD-MM-YYYY (ปี พ.ศ.) */
export const fmtDate = (d: Date | null | undefined) =>
  d ? S.fmtDate(ymd(d)) : '';

/** วันเวลาไทย DD-MM-YYYY(พ.ศ.) HH:mm */
export const fmtDateTime = (d: Date | null | undefined) => S.fmtDateTime(d);
