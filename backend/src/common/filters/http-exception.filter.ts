import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';

/** แปลง Error ทุกชนิดเป็น Error Response Format กลาง (ไม่เปิดเผย stack trace) */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // TODO
  }
}
