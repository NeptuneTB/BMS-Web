import {
  ForbiddenException,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { AuthUser } from '../auth/auth-user.ts';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator.ts';
import type { Permission } from '../permissions/permissions.ts';

/** ตรวจสิทธิ์ตาม @RequirePermissions() (สิทธิ์ของผู้ใช้ AuthGuard โหลดไว้ใน request.user) */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const need = this.reflector.getAllAndOverride<Permission[] | undefined>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!need?.length) return true;
    const user = context.switchToHttp().getRequest<{ user?: AuthUser }>().user;
    if (!user || !need.some((p) => user.permissions.includes(p)))
      throw new ForbiddenException('คุณไม่มีสิทธิ์ทำรายการนี้');
    return true;
  }
}
