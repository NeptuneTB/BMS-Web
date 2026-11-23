import { Module } from '@nestjs/common';
import { InspectionOccurrencesController } from './inspection-occurrences.controller.ts';
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
import { InspectionOccurrencesRepository } from './inspection-occurrences.repository.ts';

@Module({
  controllers: [InspectionOccurrencesController],
  providers: [InspectionOccurrencesService, InspectionOccurrencesRepository],
  exports: [InspectionOccurrencesService],
})
export class InspectionOccurrencesModule {}
