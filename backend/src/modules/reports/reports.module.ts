import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller.ts';
import { StoredReportsController } from './stored-reports.controller.ts';
import { StoredReportsService } from './stored-reports.service.ts';
import { ReportsService } from './reports.service.ts';

@Module({
  controllers: [ReportsController, StoredReportsController],
  providers: [ReportsService, StoredReportsService],
})
export class ReportsModule {}
