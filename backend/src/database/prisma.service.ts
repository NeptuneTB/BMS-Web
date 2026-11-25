import { Injectable, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.ts';
import { appConfig } from '../config/app.config.ts';

/** Prisma Client (เชื่อม PostgreSQL ผ่าน @prisma/adapter-pg) — ใช้ร่วมกันทั้ง API และ Worker */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({ adapter: new PrismaPg({ connectionString: appConfig.databaseUrl }) });
  }

  /** เชื่อมต่อฐานข้อมูลตอนเริ่ม */
  async onModuleInit() {
    await this.$connect();
  }

  /** ปิดการเชื่อมต่อ */
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
