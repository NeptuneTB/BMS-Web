import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import type { Response } from 'express';
import type { ErrorResponse } from '../dto/error-response.dto.ts';
import { fromPrismaError } from './prisma-exception.filter.ts';

/** แปลง Error ทุกชนิดเป็น Error Response Format กลาง (ไม่เปิดเผย stack trace ให้หน้าเว็บ) */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('HTTP');

  catch(raw: unknown, host: ArgumentsHost) {
    // error ของ Prisma ที่รู้จัก (ข้อมูลซ้ำ / ไม่พบ / ยังถูกอ้างถึง) → 409 / 404 แทน 500
    const exception = fromPrismaError(raw) ?? raw;
    const res = host.switchToHttp().getResponse<Response>();
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'เกิดข้อผิดพลาดในระบบ';
    let details: unknown;
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const r = exception.getResponse();
      if (typeof r === 'string') message = r;
      else {
        const m = (r as { message?: unknown }).message;
        if (Array.isArray(m)) {
          message = String(m[0]);
          details = m;
        } else if (typeof m === 'string') message = m;
      }
    } else {
      this.logger.error(
        exception instanceof Error ? exception.stack : String(exception),
      );
    }
    const body: ErrorResponse = {
      statusCode: status,
      code: HttpStatus[status] ?? 'ERROR',
      message,
      details,
      timestamp: new Date().toISOString(),
    };
    res.status(status).json(body);
  }
}
