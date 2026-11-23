import type { Role } from '../../../common/enums/role.enum.ts';

/** แก้ไขบัญชี (ส่งเฉพาะช่องที่เปลี่ยน) */
export class UpdateUserDto {
  username?: string;
  role?: Role;
  firstName?: string;
  lastName?: string;
  empId?: string;
  jobTitle?: string;
  company?: string;
  avatar?: string;
  active?: boolean;
}
