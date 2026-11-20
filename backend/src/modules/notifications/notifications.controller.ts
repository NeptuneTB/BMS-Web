import { Controller, Get, Query } from '@nestjs/common';
import { NotificationsService } from './notifications.service.js';

/** กระดิ่งแจ้งเตือน */
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  /** แจ้งเตือนของอุปกรณ์ที่เลือก / ทั้งหมวด */
  @Get()
  list(@Query('deviceId') deviceId?: string, @Query('cat') cat?: string) {
    // TODO
  }
}
