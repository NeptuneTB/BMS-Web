import { Injectable } from '@nestjs/common';

/** Prisma Client (เชื่อม PostgreSQL) — ติดตั้ง @prisma/client แล้วค่อย extends PrismaClient */
@Injectable()
export class PrismaService {
  /** เชื่อมต่อฐานข้อมูลตอนเริ่ม */
  async onModuleInit() {
    // TODO
  }

  /** ปิดการเชื่อมต่อ */
  async onModuleDestroy() {
    // TODO
  }

  /** ทำหลายตารางใน transaction เดียว */
  async transaction(fn: (tx: unknown) => Promise<unknown>) {
    // TODO
  }
}
