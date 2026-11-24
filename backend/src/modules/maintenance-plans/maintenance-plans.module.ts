import { Module } from '@nestjs/common';
import { MaintenancePlansController } from './maintenance-plans.controller.ts';
import { MaintenancePlansService } from './maintenance-plans.service.ts';
import { MaintenancePlansRepository } from './maintenance-plans.repository.ts';

@Module({
  controllers: [MaintenancePlansController],
  providers: [MaintenancePlansService, MaintenancePlansRepository],
  exports: [MaintenancePlansService],
})
export class MaintenancePlansModule {}
