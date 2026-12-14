import { ROLES, type Role } from './labels.ts';

/**
 * รายการสิทธิ์ทั้งหมดของระบบ (ค่าตั้งต้นดู README หัวข้อ บทบาทและสิทธิ์)
 * - ค่าที่ใช้จริงเก็บในตาราง role_permissions — Super Admin ปรับได้ที่หน้า Settings > สิทธิ์ตามบทบาท
 * - `defaults` = ค่าตั้งต้น (ใส่ลงตารางตอน migration และใช้กับข้อมูลจำลองของหน้าเว็บ)
 * - เพิ่มสิทธิ์ใหม่: เพิ่มที่นี่ + เขียน migration ใส่ค่าตั้งต้นลง role_permissions
 * - `locked` = ปรับไม่ได้ (กันล็อกตัวเองออกจากระบบ)
 * - การดูข้อมูล (อุปกรณ์ / Request / ปฏิทิน / Work Order) ทุกบทบาทที่ล็อกอินทำได้เสมอ ไม่อยู่ในตารางนี้
 */
export const PERMISSIONS = {
  'records.edit': {
    label: 'แก้ไข Request / แบบฟอร์มตรวจ / ลายเซ็น / ไฟล์แนบ',
    group: 'Request',
    defaults: ['TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'],
  },
  'records.submit': {
    label: 'ส่งงานเป็น รอการยืนยัน',
    group: 'Request',
    defaults: ['TECHNICIAN'],
  },
  'records.approve': {
    label: 'ยืนยัน / ส่งกลับงาน, ตั้งสถานะ เสร็จสิ้น, เปลี่ยนวันที่ของรอบโดยตรง',
    group: 'Request',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'records.delete': {
    label: 'ลบ Request',
    group: 'Request',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'records.myRequest': {
    label: 'My Request (แจ้งงาน)',
    group: 'Request',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'schedule.request': {
    label: 'ขอเลื่อน / ข้ามรอบตรวจ',
    group: 'รอบตรวจ',
    defaults: ['TECHNICIAN'],
  },
  'schedule.review': {
    label: 'อนุมัติ / ปฏิเสธ คำขอเลื่อน / ข้ามรอบ',
    group: 'รอบตรวจ',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'workOrders.create': {
    label: 'เปิด Work Order',
    group: 'Work Order',
    defaults: ['TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'],
  },
  'workOrders.work': {
    label: 'ทำงานตาม Work Order ที่ได้รับมอบหมาย (เริ่ม / พัก / ขอปิดงาน / แนบไฟล์)',
    group: 'Work Order',
    defaults: ['TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'],
  },
  'workOrders.manage': {
    label: 'แก้ไข / มอบหมาย / ยกเลิก / อนุมัติปิด Work Order',
    group: 'Work Order',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'dashboard.view': {
    label: 'ดู Dashboard',
    group: 'รายงาน',
    defaults: ['VIEWER', 'TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'],
  },
  'reports.export': {
    label: 'ออกรายงาน (PDF / Excel)',
    group: 'รายงาน',
    defaults: ['VIEWER', 'TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'],
  },
  'reports.store': {
    label: 'อัปโหลดไฟล์รายงานเก็บลงระบบ',
    group: 'รายงาน',
    defaults: ['TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'],
  },
  'users.manageStaff': {
    label: 'จัดการบัญชี Technician / Viewer',
    group: 'ระบบ',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'users.manageAdmins': {
    label: 'จัดการบัญชี Admin / Super Admin',
    group: 'ระบบ',
    defaults: ['SUPER_ADMIN'],
    locked: true,
  },
  'settings.notifications': {
    label: 'ตั้งกฎแจ้งเตือน',
    group: 'ระบบ',
    defaults: ['ADMIN', 'SUPER_ADMIN'],
  },
  'settings.roles': {
    label: 'ตั้งสิทธิ์ตามบทบาท (หน้านี้)',
    group: 'ระบบ',
    defaults: ['SUPER_ADMIN'],
    locked: true,
  },
} as const satisfies Record<
  string,
  { label: string; group: string; defaults: Role[]; locked?: boolean }
>;

export type Permission = keyof typeof PERMISSIONS;
export const ALL_PERMISSIONS = Object.keys(PERMISSIONS) as Permission[];
export const ALL_ROLES: readonly Role[] = ROLES;

export const isPermission = (p: string): p is Permission => p in PERMISSIONS;
export const isLocked = (p: Permission) =>
  'locked' in PERMISSIONS[p] && PERMISSIONS[p].locked === true;

/** สิทธิ์ตั้งต้นของบทบาท */
export function defaultPermissions(role: Role): Permission[] {
  return ALL_PERMISSIONS.filter((p) =>
    (PERMISSIONS[p].defaults as readonly Role[]).includes(role),
  );
}

/** บทบาทเป้าหมายที่จัดการบัญชีได้ ตามสิทธิ์ที่มี */
export function manageableRoles(perms: Iterable<string>): Role[] {
  const has = new Set(perms);
  return [
    ...(has.has('users.manageAdmins')
      ? (['SUPER_ADMIN', 'ADMIN'] as Role[])
      : []),
    ...(has.has('users.manageStaff')
      ? (['TECHNICIAN', 'VIEWER'] as Role[])
      : []),
  ];
}
