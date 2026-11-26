import {
  ConflictException,
  NotFoundException,
  type HttpException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.ts';

/**
 * แปลง error จาก Prisma ที่ service ไม่ได้ดักเอง เป็น HTTP error ภาษาไทย (แทน 500) — HttpExceptionFilter เรียกใช้
 * - P2002 ข้อมูลซ้ำ (unique) → 409
 * - P2003 / P2014 ยังมีข้อมูลอื่นอ้างถึง (foreign key) → 409
 * - P2025 ไม่พบข้อมูลที่จะแก้ / ลบ → 404
 * ไม่ใช่ error ของ Prisma หรือรหัสอื่น = null (ให้เป็น 500 ตามเดิม)
 */
export function fromPrismaError(e: unknown): HttpException | null {
  if (!(e instanceof Prisma.PrismaClientKnownRequestError)) return null;
  switch (e.code) {
    case 'P2002':
      return new ConflictException('ข้อมูลนี้มีอยู่แล้ว (ซ้ำกับรายการเดิม)');
    case 'P2003':
    case 'P2014':
      return new ConflictException(
        'ทำรายการไม่ได้ เพราะยังมีข้อมูลอื่นอ้างถึงรายการนี้',
      );
    case 'P2025':
      return new NotFoundException('ไม่พบข้อมูล หรือถูกลบไปแล้ว');
    default:
      return null;
  }
}
