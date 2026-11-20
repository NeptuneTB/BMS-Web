import { SetMetadata } from '@nestjs/common';
import type { Role } from '../enums/role.enum.js';

export const ROLES_KEY = 'roles';
/** กำหนดบทบาทที่เข้า endpoint ได้ เช่น @Roles(Role.Admin) */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

export const ADMIN_LEVEL_KEY = 'adminLevel';
/** จำกัดเฉพาะ Admin ระดับที่กำหนด เช่น @AdminLevelRequired(1) */
export const AdminLevelRequired = (level: number) => SetMetadata(ADMIN_LEVEL_KEY, level);
