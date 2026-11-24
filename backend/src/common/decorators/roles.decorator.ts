import { SetMetadata } from '@nestjs/common';
import type { Role } from '../enums/role.enum.ts';

export const ROLES_KEY = 'roles';
/** กำหนดบทบาทที่เข้า endpoint ได้ เช่น @Roles(Role.Admin) */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
