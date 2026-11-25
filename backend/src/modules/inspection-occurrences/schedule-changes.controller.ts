import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import {
  CreateScheduleChangeDto,
  ReviewScheduleChangeDto,
  ScheduleChangeFilterDto,
} from './dto/schedule-change.dto.ts';
import { ScheduleChangesService } from './schedule-changes.service.ts';

/** คำขอเลื่อน / ข้ามรอบ ของรายการ */
@ApiTags('รอบตรวจ (เลื่อน / ข้ามรอบ)')
@Controller('records/:recordId/schedule-changes')
export class RecordScheduleChangesController {
  constructor(private readonly service: ScheduleChangesService) {}

  /** ประวัติคำขอของรายการ (ทุกบทบาท) */
  @Get()
  list(@Param('recordId', ParseUUIDPipe) recordId: string) {
    return this.service.listForRequest(recordId);
  }

  /** ยื่นคำขอ (ผู้มีสิทธิ์อนุมัติยื่นเอง = อนุมัติทันที) */
  @Post()
  @RequirePermissions('schedule.request', 'schedule.review')
  create(
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Body() dto: CreateScheduleChangeDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.create(recordId, dto, user);
  }
}

/** รายการคำขอทั้งหมด + อนุมัติ / ปฏิเสธ */
@ApiTags('รอบตรวจ (เลื่อน / ข้ามรอบ)')
@Controller('schedule-changes')
export class ScheduleChangesController {
  constructor(private readonly service: ScheduleChangesService) {}

  @Get()
  list(@Query() q: ScheduleChangeFilterDto) {
    return this.service.list(q.status);
  }

  @Post(':id/approve')
  @RequirePermissions('schedule.review')
  approve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReviewScheduleChangeDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.review(id, 'APPROVED', dto.note ?? '', user);
  }

  @Post(':id/reject')
  @RequirePermissions('schedule.review')
  reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReviewScheduleChangeDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.review(id, 'REJECTED', dto.note ?? '', user);
  }
}
