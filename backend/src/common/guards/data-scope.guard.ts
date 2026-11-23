import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจขอบเขตข้อมูล (Team / Assigned work — ระบบใช้องค์กรเดียว ไม่มี Site/Building) กัน IDOR */
@Injectable()
export class DataScopeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    return true;
  }
}
