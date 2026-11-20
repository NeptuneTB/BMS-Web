import { Module } from '@nestjs/common';
import { MaintenancePlansController } from './maintenance-plans.controller.js';
import { MaintenancePlansService } from './maintenance-plans.service.js';
import { MaintenancePlansRepository } from './maintenance-plans.repository.js';

@Module({
  controllers: [MaintenancePlansController],
  providers: [MaintenancePlansService, MaintenancePlansRepository],
  exports: [MaintenancePlansService],
})
export class MaintenancePlansModule {}
