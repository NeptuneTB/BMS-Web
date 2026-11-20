import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจขอบเขตข้อมูล (Organization / Site / Building / Team / Assigned work) กัน IDOR */
@Injectable()
export class DataScopeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    return true;
  }
}
