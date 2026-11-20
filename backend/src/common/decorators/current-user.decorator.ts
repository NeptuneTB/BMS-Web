import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

/** ดึงบัญชีที่ล็อกอินอยู่จาก request */
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  // TODO
  void ctx;
});
