import { Module } from '@nestjs/common';
import { AutoConfirmService } from '../inspection-occurrences/auto-confirm.service.ts';
import { NotificationDeliveryService } from './notification-delivery.service.ts';
import { NotificationRulesService } from './notification-rules.service.ts';
import { NotificationsController } from './notifications.controller.ts';
import { NotificationsRepository } from './notifications.repository.ts';
import { NotificationsService } from './notifications.service.ts';

/** กระดิ่งแจ้งเตือน — NotificationRules / Delivery / Repository (ตาราง notifications + กฎตั้งค่าได้) ยังไม่ยืนยัน: เป็นโครงไว้ */
@Module({
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    NotificationsRepository,
    NotificationRulesService,
    NotificationDeliveryService,
    AutoConfirmService,
  ],
  exports: [
    NotificationsService,
    NotificationRulesService,
    NotificationDeliveryService,
  ],
})
export class NotificationsModule {}
