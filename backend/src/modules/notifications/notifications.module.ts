import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller.ts';
import { NotificationsService } from './notifications.service.ts';
import { NotificationsRepository } from './notifications.repository.ts';
import { NotificationRulesService } from './notification-rules.service.ts';
import { NotificationDeliveryService } from './notification-delivery.service.ts';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, NotificationsRepository, NotificationRulesService, NotificationDeliveryService],
  exports: [NotificationsService, NotificationRulesService, NotificationDeliveryService],
})
export class NotificationsModule {}
