import {
  ForbiddenException,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { AuthUser } from '../auth/auth-user.ts';
import { ROLES_KEY } from '../decorators/roles.decorator.ts';
import type { Role } from '../enums/role.enum.ts';

/** ตรวจบทบาทตาม @Roles() — ไม่ติดป้าย = ทุกบทบาทที่ล็อกอินแล้วเข้าได้ */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<Role[] | undefined>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!roles?.length) return true;
    const user = context.switchToHttp().getRequest<{ user?: AuthUser }>().user;
    if (!user || !roles.includes(user.role))
      throw new ForbiddenException('คุณไม่มีสิทธิ์ทำรายการนี้');
    return true;
  }
}
