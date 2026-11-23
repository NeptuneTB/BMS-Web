import type { Role } from '../../../common/enums/role.enum.ts';

/** เพิ่มบัญชีใหม่ */
export class CreateAccountDto {
  username: string;
  password: string;
  role: Role;
  level?: number;
  firstName?: string;
  lastName?: string;
  empId?: string;
  jobTitle?: string;
  company?: string;
}
