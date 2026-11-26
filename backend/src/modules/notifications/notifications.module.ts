import { Module } from '@nestjs/common';
import { NotificationGeneratorService } from './notification-generator.service.ts';
import { NotificationRulesService } from './notification-rules.service.ts';
import {
  NotificationRulesController,
  NotificationsController,
} from './notifications.controller.ts';
import { NotificationsService } from './notifications.service.ts';

/** กระดิ่งแจ้งเตือน (ตาราง notifications) + กฎแจ้งเตือนที่ตั้งได้ — Worker ใช้ NotificationGeneratorService สร้างแจ้งเตือน */
@Module({
  controllers: [NotificationsController, NotificationRulesController],
  providers: [
    NotificationsService,
    NotificationRulesService,
    NotificationGeneratorService,
  ],
  exports: [NotificationRulesService, NotificationGeneratorService],
})
export class NotificationsModule {}
