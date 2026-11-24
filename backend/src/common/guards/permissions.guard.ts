import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจ permission ตาม @RequirePermissions() */
@Injectable()
export class PermissionsGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    return true;
  }
}
