import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';

/** บันทึก Audit Log อัตโนมัติสำหรับ endpoint ที่เปลี่ยนข้อมูล */
@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    // TODO
    return next.handle();
  }
}
