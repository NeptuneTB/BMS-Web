import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';

/** แปลง Error จาก Prisma (unique / FK / not found) เป็น HTTP error ที่เหมาะสม */
@Catch()
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    // TODO
  }
}
