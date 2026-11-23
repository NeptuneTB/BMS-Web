/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบ Worker: บอกว่า Worker มีงานเบื้องหลังอะไรบ้าง (สร้างรอบตรวจ แจ้งเตือน รายงาน ไฟล์ outbox)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - database/database.module.ts
 *   - integrations/file-storage/file-storage.module.ts
 *   - modules/notifications/notifications.module.ts
 *   - modules/outbox/outbox.module.ts
 *   - worker/outbox-dispatcher.service.ts
 *   - worker/processors/file-processing.processor.ts
 *   - worker/processors/inspection-scheduler.processor.ts
 *   - worker/processors/notification.processor.ts
 *   - worker/processors/report.processor.ts
 *   - worker/scheduler.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - worker.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.ts';
import { FileStorageModule } from '../integrations/file-storage/file-storage.module.ts';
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
  imports: [DatabaseModule, FileStorageModule, OutboxModule, NotificationsModule],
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
