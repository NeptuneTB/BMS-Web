import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import {
  AssignWorkOrderDto,
  CloseWorkOrderDto,
  CreateWorkOrderDto,
  UpdateWorkOrderDto,
  WorkOrderFilterDto,
  WorkOrderNoteDto,
} from './dto/work-order.dto.ts';
import { WorkOrdersService } from './work-orders.service.ts';

/** Work Order — ดูได้ทุกบทบาท, เปลี่ยนแปลงตามสิทธิ์ workOrders.* */
@ApiTags('Work Order')
@Controller('work-orders')
export class WorkOrdersController {
  constructor(private readonly service: WorkOrdersService) {}

  /** รายการ (?status=OPEN,ASSIGNED&equipmentId=&requestId=&assignedTo=me&q=) */
  @Get()
  findAll(@Query() f: WorkOrderFilterDto, @CurrentUser() user: AuthUser) {
    return this.service.findAll(f, user);
  }

  /** ผู้ที่มอบหมายงานให้ได้ */
  @Get('assignees')
  @RequirePermissions('workOrders.manage')
  assignees() {
    return this.service.assignees();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  /** เปิด Work Order — คืน { id, code } */
  @Post()
  @RequirePermissions('workOrders.create')
  create(@Body() dto: CreateWorkOrderDto, @CurrentUser() user: AuthUser) {
    return this.service.create(dto, user);
  }

  @Patch(':id')
  @RequirePermissions('workOrders.create', 'workOrders.manage')
  @HttpCode(204)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWorkOrderDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.update(id, dto, user);
  }

  @Post(':id/assign')
  @RequirePermissions('workOrders.manage')
  @HttpCode(204)
  assign(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignWorkOrderDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.assign(id, dto.assignedToId, user);
  }

  /** เริ่มงาน (งานที่ยังไม่มีคนรับ = รับงานเอง) */
  @Post(':id/start')
  @RequirePermissions('workOrders.work', 'workOrders.manage')
  @HttpCode(204)
  start(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser) {
    return this.service.act(id, 'start', {}, user);
  }

  @Post(':id/hold')
  @RequirePermissions('workOrders.work', 'workOrders.manage')
  @HttpCode(204)
  hold(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: WorkOrderNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.act(id, 'hold', dto, user);
  }

  /** ขอปิดงาน (ผลการซ่อม) → รอ Admin อนุมัติ */
  @Post(':id/request-close')
  @RequirePermissions('workOrders.work', 'workOrders.manage')
  @HttpCode(204)
  requestClose(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CloseWorkOrderDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.act(id, 'request-close', dto, user);
  }

  @Post(':id/approve-close')
  @RequirePermissions('workOrders.manage')
  @HttpCode(204)
  approveClose(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: WorkOrderNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.act(id, 'approve-close', dto, user);
  }

  @Post(':id/reject-close')
  @RequirePermissions('workOrders.manage')
  @HttpCode(204)
  rejectClose(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: WorkOrderNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.act(id, 'reject-close', dto, user);
  }

  /** Admin ปิดงานเองทันที (ต้องมีผลการซ่อม) */
  @Post(':id/close')
  @RequirePermissions('workOrders.manage')
  @HttpCode(204)
  close(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CloseWorkOrderDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.act(id, 'close', dto, user);
  }

  @Post(':id/cancel')
  @RequirePermissions('workOrders.manage')
  @HttpCode(204)
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: WorkOrderNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.act(id, 'cancel', dto, user);
  }

  /** บันทึกความคืบหน้า */
  @Post(':id/comments')
  @RequirePermissions('workOrders.work', 'workOrders.create', 'workOrders.manage')
  @HttpCode(204)
  comment(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: WorkOrderNoteDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.comment(id, dto.note ?? '', user);
  }
}
