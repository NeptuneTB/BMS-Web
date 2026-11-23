import { Module } from '@nestjs/common';
import { SeedController } from './seed.controller.ts';
import { SeedService } from './seed.service.ts';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
