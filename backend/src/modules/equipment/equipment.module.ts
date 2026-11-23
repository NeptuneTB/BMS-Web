import { Module } from '@nestjs/common';
import { EquipmentController } from './equipment.controller.ts';
import { EquipmentService } from './equipment.service.ts';

@Module({
  controllers: [EquipmentController],
  providers: [EquipmentService],
  exports: [EquipmentService],
})
export class EquipmentModule {}
