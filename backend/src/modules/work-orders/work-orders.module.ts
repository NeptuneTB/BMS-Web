import { Module } from '@nestjs/common';
import { WorkOrdersController } from './work-orders.controller.ts';
import { WorkOrdersService } from './work-orders.service.ts';

/** Work Order / ประวัติการซ่อม (ไฟล์แนบอยู่ในโมดูล attachments) */
@Module({
  controllers: [WorkOrdersController],
  providers: [WorkOrdersService],
})
export class WorkOrdersModule {}
