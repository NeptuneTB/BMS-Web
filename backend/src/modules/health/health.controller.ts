import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service.ts';

/** Health check (API / DB / Redis / Storage) — /health */
@Controller('health')
export class HealthController {
  constructor(private readonly service: HealthService) {}

  /** สถานะระบบ */
  @Get()
  check() {
    // TODO
  }
}
