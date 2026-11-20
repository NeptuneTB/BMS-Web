import type { Role } from '../../../common/enums/role.enum.js';

/** แก้ไขบัญชี (ส่งเฉพาะช่องที่เปลี่ยน) */
export class UpdateAccountDto {
  username?: string;
  role?: Role;
  level?: number;
  firstName?: string;
  lastName?: string;
  empId?: string;
  jobTitle?: string;
  company?: string;
  avatar?: string;
  active?: boolean;
}
