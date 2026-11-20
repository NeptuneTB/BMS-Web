import { Module } from '@nestjs/common';
import { InspectionTemplatesController } from './inspection-templates.controller.js';
import { InspectionTemplatesService } from './inspection-templates.service.js';
import { InspectionTemplatesRepository } from './inspection-templates.repository.js';

@Module({
  controllers: [InspectionTemplatesController],
  providers: [InspectionTemplatesService, InspectionTemplatesRepository],
  exports: [InspectionTemplatesService],
})
export class InspectionTemplatesModule {}
