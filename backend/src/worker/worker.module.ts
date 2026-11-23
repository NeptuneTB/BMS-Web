import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.ts';
import { FileStorageModule } from '../integrations/file-storage/file-storage.module.ts';
import { EmailModule } from '../integrations/email/email.module.ts';
import { OutboxModule } from '../modules/outbox/outbox.module.ts';
import { NotificationsModule } from '../modules/notifications/notifications.module.ts';
import { InspectionSchedulerProcessor } from './processors/inspection-scheduler.processor.ts';
import { NotificationProcessor } from './processors/notification.processor.ts';
import { ReportProcessor } from './processors/report.processor.ts';
import { FileProcessingProcessor } from './processors/file-processing.processor.ts';
import { OutboxDispatcherService } from './outbox-dispatcher.service.ts';
import { SchedulerService } from './scheduler.service.ts';

/** Worker process: ไม่มี HTTP controller ใช้ domain module ร่วมกับ API */
@Module({
  imports: [DatabaseModule, FileStorageModule, EmailModule, OutboxModule, NotificationsModule],
  providers: [
    InspectionSchedulerProcessor,
    NotificationProcessor,
    ReportProcessor,
    FileProcessingProcessor,
    OutboxDispatcherService,
    SchedulerService,
  ],
})
export class WorkerModule {}
