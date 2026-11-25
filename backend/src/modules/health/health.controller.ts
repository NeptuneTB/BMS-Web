import { ApiTags } from '@nestjs/swagger';
import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator.ts';
import { HealthService } from './health.service.ts';

/** Health check (API / DB / Redis / Storage) — /health (ไม่ต้องล็อกอิน ไม่เปิดเผยรายละเอียด error) */
@ApiTags('ระบบ')
@Controller('health')
export class HealthController {
  constructor(private readonly service: HealthService) {}

  @Public()
  @Get()
  async check() {
    const r = await this.service.check();
    if (r.status !== 'ok') throw new ServiceUnavailableException(r);
    return r;
  }
}
