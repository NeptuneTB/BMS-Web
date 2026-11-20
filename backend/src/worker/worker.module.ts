import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { FileStorageModule } from '../integrations/file-storage/file-storage.module.js';
import { EmailModule } from '../integrations/email/email.module.js';
import { OutboxModule } from '../modules/outbox/outbox.module.js';
import { NotificationsModule } from '../modules/notifications/notifications.module.js';
import { InspectionSchedulerProcessor } from './processors/inspection-scheduler.processor.js';
import { NotificationProcessor } from './processors/notification.processor.js';
import { ReportProcessor } from './processors/report.processor.js';
import { FileProcessingProcessor } from './processors/file-processing.processor.js';
import { OutboxDispatcherService } from './outbox-dispatcher.service.js';
import { SchedulerService } from './scheduler.service.js';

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
