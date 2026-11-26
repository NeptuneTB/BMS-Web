import { Module } from '@nestjs/common';
import { EquipmentModule } from '../equipment/equipment.module.ts';
import { AutoConfirmService } from './auto-confirm.service.ts';
import { CalendarController } from './calendar.controller.ts';
import { CalendarService } from './calendar.service.ts';
import { MyRequestsController } from './my-requests.controller.ts';
import { RecordsController } from './records.controller.ts';
import { RecordsRepository } from './records.repository.ts';
import { RecordsService } from './records.service.ts';
import { RecurrenceService } from './recurrence.service.ts';
import {
  RecordScheduleChangesController,
  ScheduleChangesController,
} from './schedule-changes.controller.ts';
import { ScheduleChangesService } from './schedule-changes.service.ts';

/**
 * Request / รอบตรวจ / My Request / ปฏิทิน / คำขอเลื่อน-ข้ามรอบ (เดิมโมดูล records + calendar ตาม mockup — ADR-0002)
 * รอบตรวจตั้งที่ Request เอง (ยังไม่มี Maintenance Plan): รอบถัดไปสร้างเมื่อรอบนี้ปิด (recurrence.service.ts)
 */
@Module({
  imports: [EquipmentModule],
  controllers: [
    RecordsController,
    MyRequestsController,
    CalendarController,
    RecordScheduleChangesController,
    ScheduleChangesController,
  ],
  providers: [
    RecordsService,
    RecordsRepository,
    CalendarService,
    AutoConfirmService,
    RecurrenceService,
    ScheduleChangesService,
  ],
  exports: [RecordsService, AutoConfirmService, RecurrenceService],
})
export class InspectionOccurrencesModule {}
