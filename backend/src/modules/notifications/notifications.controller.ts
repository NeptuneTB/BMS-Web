import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { UpdateNotificationRuleDto } from './dto/notification-rule.dto.ts';
import { NotificationRulesService } from './notification-rules.service.ts';
import { NotificationsService } from './notifications.service.ts';

/** กระดิ่งแจ้งเตือนของผู้ใช้ — แสดงแจ้งเตือนรวมทั้งหมด (ไม่กรองตามหน้า) */
@ApiTags('แจ้งเตือน')
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  /** { unread, items } ล่าสุด 50 รายการ */
  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.service.list(user);
  }

  @Post('read-all')
  @HttpCode(204)
  readAll(@CurrentUser() user: AuthUser) {
    return this.service.markAllRead(user);
  }

  @Post(':id/read')
  @HttpCode(204)
  read(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser) {
    return this.service.markRead(id, user);
  }
}

/** กฎแจ้งเตือน (Settings) */
@ApiTags('ตั้งค่า')
@Controller('notification-rules')
@RequirePermissions('settings.notifications')
export class NotificationRulesController {
  constructor(private readonly rules: NotificationRulesService) {}

  @Get()
  list() {
    return this.rules.list();
  }

  @Put(':type')
  update(
    @Param('type') type: string,
    @Body() dto: UpdateNotificationRuleDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.rules.update(type, dto, user);
  }
}
