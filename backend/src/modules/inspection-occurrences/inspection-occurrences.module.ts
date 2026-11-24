import { Module } from '@nestjs/common';
import { InspectionOccurrencesController } from './inspection-occurrences.controller.ts';
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
import { InspectionOccurrencesRepository } from './inspection-occurrences.repository.ts';
// เดิมโมดูล records + calendar ตาม mockup (ADR-0002): Request / งานตรวจ / ปฏิทิน
import { RecordsController } from './records.controller.ts';
import { MyRequestsController } from './my-requests.controller.ts';
import { RecordsService } from './records.service.ts';
import { CalendarController } from './calendar.controller.ts';
import { CalendarService } from './calendar.service.ts';

@Module({
  controllers: [InspectionOccurrencesController, RecordsController, MyRequestsController, CalendarController],
  providers: [InspectionOccurrencesService, InspectionOccurrencesRepository, RecordsService, CalendarService],
  exports: [InspectionOccurrencesService, RecordsService],
})
export class InspectionOccurrencesModule {}
