import type { NotificationType } from '../../common/enums/notification-type.enum.ts';

/** คำอธิบายกฎแต่ละชนิด (หน้า Settings) — roles: ตั้งบทบาทผู้รับได้, days: ตั้งจำนวนวันล่วงหน้าได้ */
export const RULE_META: Record<
  NotificationType,
  { label: string; recipients: string; roles: boolean; days: boolean }
> = {
  DUE_SOON: {
    label: 'ใกล้ถึงกำหนดตรวจ',
    recipients: 'บทบาทที่เลือก',
    roles: true,
    days: true,
  },
  OVERDUE: {
    label: 'เลยกำหนดตรวจ',
    recipients: 'บทบาทที่เลือก',
    roles: true,
    days: false,
  },
  PENDING_CONFIRMATION: {
    label: 'งานรอการยืนยัน (ช่างส่งงาน)',
    recipients: 'บทบาทที่เลือก',
    roles: true,
    days: false,
  },
  SCHEDULE_CHANGE_REQUESTED: {
    label: 'มีคำขอเลื่อน / ข้ามรอบ',
    recipients: 'บทบาทที่เลือก',
    roles: true,
    days: false,
  },
  SCHEDULE_CHANGE_REVIEWED: {
    label: 'ผลการพิจารณาคำขอเลื่อน / ข้ามรอบ',
    recipients: 'ผู้ยื่นคำขอ',
    roles: false,
    days: false,
  },
  WORK_ORDER_ASSIGNED: {
    label: 'ได้รับมอบหมาย Work Order',
    recipients: 'ผู้รับมอบหมาย',
    roles: false,
    days: false,
  },
  WORK_ORDER_CLOSE_REQUESTED: {
    label: 'Work Order ขอปิดงาน',
    recipients: 'บทบาทที่เลือก',
    roles: true,
    days: false,
  },
  WORK_ORDER_REVIEWED: {
    label: 'Work Order ถูกปิด / ส่งกลับ / ยกเลิก',
    recipients: 'ผู้รับมอบหมาย และผู้เปิดงาน',
    roles: false,
    days: false,
  },
};
