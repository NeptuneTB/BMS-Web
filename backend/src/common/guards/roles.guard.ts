import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจบทบาท / ระดับ Admin ตาม @Roles() และ @AdminLevelRequired() */
@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    void context;
    return true;
  }
}
