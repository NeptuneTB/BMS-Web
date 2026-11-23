import type { Role } from '../../../common/enums/role.enum.ts';

/** เพิ่มบัญชีใหม่ */
export class CreateUserDto {
  username: string;
  password: string;
  role: Role;
  firstName?: string;
  lastName?: string;
  empId?: string;
  jobTitle?: string;
  company?: string;
}
