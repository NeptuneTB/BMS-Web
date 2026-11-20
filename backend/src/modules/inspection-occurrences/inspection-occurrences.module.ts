import { Module } from '@nestjs/common';
import { InspectionOccurrencesController } from './inspection-occurrences.controller.js';
import { InspectionOccurrencesService } from './inspection-occurrences.service.js';
import { InspectionOccurrencesRepository } from './inspection-occurrences.repository.js';

@Module({
  controllers: [InspectionOccurrencesController],
  providers: [InspectionOccurrencesService, InspectionOccurrencesRepository],
  exports: [InspectionOccurrencesService],
})
export class InspectionOccurrencesModule {}
