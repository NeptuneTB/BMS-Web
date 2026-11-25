import { Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { redisConfig } from '../../config/redis.config.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { NfsStorageService } from '../../integrations/file-storage/nfs-storage.service.ts';

type Check = 'up' | 'down';

/** Health check (API / DB / Redis / ที่เก็บไฟล์ NAS) */
@Injectable()
export class HealthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: NfsStorageService,
  ) {}

  /** ตรวจทุกส่วน — ok = ทุกส่วนทำงาน */
  async check() {
    const [database, redis, storage] = await Promise.all([
      this.checkDatabase(),
      this.checkRedis(),
      this.checkStorage(),
    ]);
    return {
      status:
        database === 'up' && redis === 'up' && storage === 'up'
          ? 'ok'
          : 'error',
      checks: { api: 'up' as Check, database, redis, storage },
    };
  }

  async checkDatabase(): Promise<Check> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return 'up';
    } catch {
      return 'down';
    }
  }

  async checkRedis(): Promise<Check> {
    const r = new Redis({
      ...redisConfig,
      lazyConnect: true,
      connectTimeout: 2000,
      maxRetriesPerRequest: 0,
      enableOfflineQueue: false,
    });
    try {
      await r.connect();
      return (await r.ping()) === 'PONG' ? 'up' : 'down';
    } catch {
      return 'down';
    } finally {
      r.disconnect();
    }
  }

  async checkStorage(): Promise<Check> {
    try {
      await this.storage.healthCheck();
      return 'up';
    } catch {
      return 'down';
    }
  }
}
