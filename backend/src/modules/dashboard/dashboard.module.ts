import { Module } from '@nestjs/common';
import { InspectionOccurrencesModule } from '../inspection-occurrences/inspection-occurrences.module.ts';
import { DashboardController } from './dashboard.controller.ts';
import { DashboardService } from './dashboard.service.ts';

@Module({
  imports: [InspectionOccurrencesModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
