import { Module } from '@nestjs/common';
import { WorkOrdersController } from './work-orders.controller.ts';
import { WorkOrdersService } from './work-orders.service.ts';
import { WorkOrdersRepository } from './work-orders.repository.ts';

@Module({
  controllers: [WorkOrdersController],
  providers: [WorkOrdersService, WorkOrdersRepository],
  exports: [WorkOrdersService],
})
export class WorkOrdersModule {}
