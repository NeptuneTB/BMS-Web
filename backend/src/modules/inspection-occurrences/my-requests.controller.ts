import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, Post } from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { CreateRecordDto } from './dto/create-record.dto.ts';
import { RecordsService } from './records.service.ts';

/** หน้า My Request (เฉพาะ Admin / Super Admin) */
@ApiTags('Request')
@Controller('my-requests')
@RequirePermissions('records.myRequest')
export class MyRequestsController {
  constructor(private readonly service: RecordsService) {}

  /** Request ที่ตัวเองแจ้ง */
  @Get()
  findMine(@CurrentUser() user: AuthUser) {
    return this.service.summaries({ createdById: user.id });
  }

  /** แจ้ง Request ใหม่ — คืน { id } */
  @Post()
  create(@Body() dto: CreateRecordDto, @CurrentUser() user: AuthUser) {
    return this.service.create(dto, user);
  }
}
