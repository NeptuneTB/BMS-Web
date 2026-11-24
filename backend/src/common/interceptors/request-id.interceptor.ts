import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';

/** สร้าง/ส่งต่อ Correlation (Request) ID */
@Injectable()
export class RequestIdInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    // TODO
    return next.handle();
  }
}
