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
  PENDING_CONFIRMATION: 'รอการยืนยัน', // ช่างส่งงานแล้ว รอ Admin ยืนยัน
  COMPLETED: 'เสร็จสิ้น',
  CANCELLED: 'ยกเลิก',
  SKIPPED: 'ข้ามรอบ', // Admin อนุมัติคำขอข้ามรอบ
} as const;
export type RecordStatusCode = keyof typeof RECORD_STATUS_TH;
export type RecordStatusTh = (typeof RECORD_STATUS_TH)[RecordStatusCode];

/** สถานะ Work Order */
export const WO_STATUS_TH = {
  OPEN: 'เปิดงาน',
  ASSIGNED: 'มอบหมายแล้ว',
  IN_PROGRESS: 'กำลังดำเนินการ',
  ON_HOLD: 'พักงาน',
  PENDING_CLOSE_APPROVAL: 'รออนุมัติปิดงาน', // Admin ต้องอนุมัติก่อนปิด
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

/** วันที่ 'YYYY-MM-DD' -> 'DD-MM-YYYY' (รูปแบบที่แสดงบนเว็บ / ในรายงาน) */
export function fmtDate(s?: string | null) {
  return s ? s.split('-').reverse().join('-') : '';
}

/** ชื่อเดือนภาษาไทย (index 0 = มกราคม) */
export const MONTH_TH: readonly string[] = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];
