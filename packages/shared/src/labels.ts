/**
 * รหัสสถานะของ backend -> ข้อความภาษาไทยที่แสดงบนเว็บ / ในรายงาน (ชุดเดียว ใช้ทั้งสองฝั่ง)
 * หน้าเว็บใช้ข้อความไทยเป็นค่าของสถานะโดยตรง (type ใน frontend/src/types สร้างจาก map เหล่านี้)
 */

export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TECHNICIAN' | 'VIEWER';
export const ROLES: readonly Role[] = ['SUPER_ADMIN', 'ADMIN', 'TECHNICIAN', 'VIEWER'];

/** ชื่อบทบาทแบบสั้น */
export const ROLE_NAME: Record<Role, string> = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  TECHNICIAN: 'Technician',
  VIEWER: 'Viewer',
};

/** สถานะ Request / งานตรวจ */
export const RECORD_STATUS_TH = {
  PENDING: 'รอดำเนินการ',
  IN_PROGRESS: 'กำลังดำเนินการ',
  PENDING_CONFIRMATION: 'รอการยืนยัน',
  COMPLETED: 'เสร็จสิ้น',
  CANCELLED: 'ยกเลิก',
  SKIPPED: 'ข้ามรอบ',
} as const;
export type RecordStatusCode = keyof typeof RECORD_STATUS_TH;
export type RecordStatusTh = (typeof RECORD_STATUS_TH)[RecordStatusCode];

/** สถานะ Work Order */
export const WO_STATUS_TH = {
  OPEN: 'เปิดงาน',
  ASSIGNED: 'มอบหมายแล้ว',
  IN_PROGRESS: 'กำลังดำเนินการ',
  ON_HOLD: 'พักงาน',
  PENDING_CLOSE_APPROVAL: 'รออนุมัติปิดงาน',
  CLOSED: 'ปิดงาน',
  CANCELLED: 'ยกเลิก',
} as const;
export type WorkOrderStatusCode = keyof typeof WO_STATUS_TH;
export type WorkOrderStatusTh = (typeof WO_STATUS_TH)[WorkOrderStatusCode];

/** ความเร่งด่วน Work Order */
export const WO_PRIORITY_TH = {
  LOW: 'ต่ำ',
  MEDIUM: 'กลาง',
  HIGH: 'สูง',
  CRITICAL: 'สำคัญ',
} as const;
export type WorkOrderPriorityCode = keyof typeof WO_PRIORITY_TH;
export type WorkOrderPriorityTh = (typeof WO_PRIORITY_TH)[WorkOrderPriorityCode];

/** หน่วยรอบตรวจ (ทุก N วัน / สัปดาห์ / เดือน / ปี — นับจากวันที่กำหนด) */
export const RECURRENCE_UNIT_TH = {
  DAY: 'วัน',
  WEEK: 'สัปดาห์',
  MONTH: 'เดือน',
  YEAR: 'ปี',
} as const;
export type RecurrenceUnit = keyof typeof RECURRENCE_UNIT_TH;

/** ข้อความรอบตรวจ เช่น "ทุก 3 เดือน" (null = ครั้งเดียว) */
export function recurrenceLabel(r?: { unit: RecurrenceUnit; interval: number } | null) {
  if (!r) return 'ไม่มีรอบ (ครั้งเดียว)';
  return `ทุก ${r.interval} ${RECURRENCE_UNIT_TH[r.unit] ?? r.unit}`;
}

/** สลับ key <-> value ของ map ข้างบน (ข้อความไทย -> รหัส) */
export function invert<K extends string, V extends string>(m: Record<K, V>) {
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [v, k])) as Record<V, K>;
}

/** ปี ค.ศ. -> พ.ศ. (ใช้เฉพาะตอนแสดงผล — ข้อมูล/API/ชื่อไฟล์ยังเป็น ค.ศ.) */
export const toBE = (year: number) => year + 543;

/** ปี พ.ศ. -> ค.ศ. (ใช้กับช่องกรอกปี พ.ศ. ก่อนส่ง API) */
export const fromBE = (year: number) => year - 543;

/** วันที่ 'YYYY-MM-DD' -> 'DD-MM-YYYY' โดยปีเป็น พ.ศ. (รูปแบบที่แสดงบนเว็บ / ในรายงาน / แจ้งเตือน) */
export function fmtDate(s?: string | null) {
  if (!s) return '';
  const [y, m, d] = s.split('-');
  return `${d}-${m}-${toBE(Number(y))}`;
}

/** วันเวลาไทย (Asia/Bangkok) 'DD-MM-YYYY(พ.ศ.) HH:mm' */
export function fmtDateTime(d?: Date | string | number | null) {
  if (d === undefined || d === null || d === '') return '';
  const date = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(date.getTime())) return '';
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? '';
  return `${v('day')}-${v('month')}-${toBE(Number(v('year')))} ${v('hour')}:${v('minute')}`;
}

/** ชื่อเดือนภาษาไทย (index 0 = มกราคม) */
export const MONTH_TH: readonly string[] = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];
