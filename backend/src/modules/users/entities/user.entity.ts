import type { Role } from '../../../common/enums/role.enum.ts';

/** บัญชีผู้ใช้ (Super Admin / Admin / Technician / Viewer) */
export interface User {
  id: string; // เช่น A001
  username: string;
  passwordHash: string;
  role: Role;
  firstName: string;
  lastName: string;
  empId: string;
  jobTitle: string;
  company: string;
  avatar: string;
  active: boolean; // false = ถูกระงับ
}
