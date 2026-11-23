import { Module } from '@nestjs/common';
import { BuildingsController } from './buildings.controller.ts';
import { BuildingsService } from './buildings.service.ts';
import { BuildingsRepository } from './buildings.repository.ts';

@Module({
  controllers: [BuildingsController],
  providers: [BuildingsService, BuildingsRepository],
  exports: [BuildingsService],
})
export class BuildingsModule {}
