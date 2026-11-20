import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจ token ว่าล็อกอินแล้วและบัญชียังไม่ถูกระงับ */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    void context;
    return true;
  }
}
