import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจบทบาทตาม @Roles() */
@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    void context;
    return true;
  }
}
