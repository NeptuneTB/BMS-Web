import { Controller, Post } from '@nestjs/common';
import { SeedService } from './seed.service.ts';

/** Reset demo data */
@Controller('seed')
export class SeedController {
  constructor(private readonly service: SeedService) {}

  /** Reset demo data */
  @Post('reset')
  resetDemo() {
    // TODO
  }
}
