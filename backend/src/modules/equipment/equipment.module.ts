import { Module } from '@nestjs/common';
import { EquipmentController } from './equipment.controller.ts';
import { EquipmentService } from './equipment.service.ts';
import { EquipmentRepository } from './equipment.repository.ts';

@Module({
  controllers: [EquipmentController],
  providers: [EquipmentService, EquipmentRepository],
  exports: [EquipmentService, EquipmentRepository],
})
export class EquipmentModule {}
