import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.ts';
import { AuditLogsModule } from '../modules/audit-logs/audit-logs.module.ts';
import { AutoConfirmService } from '../modules/inspection-occurrences/auto-confirm.service.ts';
import { RecurrenceService } from '../modules/inspection-occurrences/recurrence.service.ts';
import { NotificationGeneratorService } from '../modules/notifications/notification-generator.service.ts';
import { NotificationRulesService } from '../modules/notifications/notification-rules.service.ts';
import { OutboxModule } from '../modules/outbox/outbox.module.ts';
import { OutboxDispatcherService } from './outbox-dispatcher.service.ts';
import { SchedulerService } from './scheduler.service.ts';

/**
 * Worker process: ไม่มี HTTP controller ใช้ฐานข้อมูลร่วมกับ API
 * - งานประจำ (scheduler.service.ts): ยืนยันอัตโนมัติทุก 5 นาที, แจ้งเตือนใกล้ถึง/เลยกำหนดทุก 15 นาที
 * - outbox (outbox-dispatcher.service.ts): แจ้งเตือนจาก event + สร้างรอบตรวจถัดไป
 */
@Module({
  imports: [DatabaseModule, AuditLogsModule, OutboxModule],
  providers: [
    AutoConfirmService,
    RecurrenceService,
    NotificationRulesService,
    NotificationGeneratorService,
    SchedulerService,
    OutboxDispatcherService,
  ],
})
export class WorkerModule {}
