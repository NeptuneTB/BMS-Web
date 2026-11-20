import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller.js';
import { NotificationsService } from './notifications.service.js';
import { NotificationsRepository } from './notifications.repository.js';
import { NotificationRulesService } from './notification-rules.service.js';
import { NotificationDeliveryService } from './notification-delivery.service.js';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, NotificationsRepository, NotificationRulesService, NotificationDeliveryService],
  exports: [NotificationsService, NotificationRulesService, NotificationDeliveryService],
})
export class NotificationsModule {}
