import type { Role } from '../../../common/enums/role.enum.ts';

/** บัญชีผู้ใช้ที่ส่งให้หน้าเว็บ (ไม่มี password hash / ข้อมูลภายใน) */
export interface PublicUser {
  id: string;
  username: string;
  role: Role;
  firstName: string;
  lastName: string;
  empId: string;
  jobTitle: string;
  company: string;
  avatar: string;
  active: boolean; // false = ถูกระงับ
}
