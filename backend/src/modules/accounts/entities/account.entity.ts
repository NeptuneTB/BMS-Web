import type { Role } from '../../../common/enums/role.enum.js';

/** บัญชีผู้ใช้ (Admin / ช่าง / ผู้ใช้ทั่วไป) */
export interface Account {
  id: string; // เช่น A001
  username: string;
  passwordHash: string;
  role: Role;
  level?: number; // เฉพาะ Admin: 1 หรือ 2
  firstName: string;
  lastName: string;
  empId: string;
  jobTitle: string;
  company: string;
  avatar: string;
  active: boolean; // false = ถูกระงับ
}
