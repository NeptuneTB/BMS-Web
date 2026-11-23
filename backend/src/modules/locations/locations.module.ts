import { Module } from '@nestjs/common';
import { LocationsController } from './locations.controller.ts';
import { LocationsService } from './locations.service.ts';
import { LocationsRepository } from './locations.repository.ts';

@Module({
  controllers: [LocationsController],
  providers: [LocationsService, LocationsRepository],
  exports: [LocationsService],
})
export class LocationsModule {}
