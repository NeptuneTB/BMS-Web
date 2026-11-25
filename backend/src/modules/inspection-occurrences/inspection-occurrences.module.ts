import { Module } from '@nestjs/common';
import { EquipmentModule } from '../equipment/equipment.module.ts';
import { NotificationsModule } from '../notifications/notifications.module.ts';
import { AutoConfirmService } from './auto-confirm.service.ts';
import { CalendarController } from './calendar.controller.ts';
import { CalendarService } from './calendar.service.ts';
import { MyRequestsController } from './my-requests.controller.ts';
import { RecordsController } from './records.controller.ts';
import { RecordsRepository } from './records.repository.ts';
import { RecordsService } from './records.service.ts';

/**
 * Request / งานตรวจ / My Request / ปฏิทิน (เดิมโมดูล records + calendar ตาม mockup — ADR-0002)
 * TODO: รอบตรวจตาม architecture (InspectionOccurrencesController / Service / Repository) ยังไม่ยืนยันรายละเอียด — ยังไม่เปิดใช้
 */
@Module({
  imports: [EquipmentModule, NotificationsModule],
  controllers: [RecordsController, MyRequestsController, CalendarController],
  providers: [
    RecordsService,
    RecordsRepository,
    CalendarService,
    AutoConfirmService,
  ],
  exports: [RecordsService, RecordsRepository, AutoConfirmService],
})
export class InspectionOccurrencesModule {}
