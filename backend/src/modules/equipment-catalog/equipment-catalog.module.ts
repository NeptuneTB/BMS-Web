import { Module } from '@nestjs/common';
import { EquipmentCatalogController } from './equipment-catalog.controller.js';
import { EquipmentCatalogService } from './equipment-catalog.service.js';
import { EquipmentCatalogRepository } from './equipment-catalog.repository.js';

@Module({
  controllers: [EquipmentCatalogController],
  providers: [EquipmentCatalogService, EquipmentCatalogRepository],
  exports: [EquipmentCatalogService],
})
export class EquipmentCatalogModule {}
