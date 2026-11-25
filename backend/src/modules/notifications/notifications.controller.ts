import { Controller, Get } from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { NotificationsService } from './notifications.service.ts';

/** กระดิ่งแจ้งเตือน — แสดงแจ้งเตือนรวมทั้งหมด (ไม่กรองตามหน้า) */
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.service.list(user);
  }
}
