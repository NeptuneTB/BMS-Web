import { Module } from '@nestjs/common';
import { EquipmentCatalogController } from './equipment-catalog.controller.ts';
import { EquipmentCatalogService } from './equipment-catalog.service.ts';
import { EquipmentCatalogRepository } from './equipment-catalog.repository.ts';

@Module({
  controllers: [EquipmentCatalogController],
  providers: [EquipmentCatalogService, EquipmentCatalogRepository],
  exports: [EquipmentCatalogService],
})
export class EquipmentCatalogModule {}
