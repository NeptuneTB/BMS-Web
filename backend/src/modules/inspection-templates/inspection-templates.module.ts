import { Module } from '@nestjs/common';
import { InspectionTemplatesController } from './inspection-templates.controller.ts';
import { InspectionTemplatesService } from './inspection-templates.service.ts';
import { InspectionTemplatesRepository } from './inspection-templates.repository.ts';

@Module({
  controllers: [InspectionTemplatesController],
  providers: [InspectionTemplatesService, InspectionTemplatesRepository],
  exports: [InspectionTemplatesService],
})
export class InspectionTemplatesModule {}
