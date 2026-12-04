import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Res,
  StreamableFile,
} from '@nestjs/common';
import type { Response } from 'express';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { CreateRecordDto } from './dto/create-record.dto.ts';
import { RecordFilterDto } from './dto/record-filter.dto.ts';
import {
  DuplicateRecordDto,
  RejectRecordDto,
  SignatureBlockDto,
  UpdateRequestSectionDto,
} from './dto/update-record.dto.ts';
import { RecordsService } from './records.service.ts';

/** All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด (ดูได้ทุกบทบาท) */
@ApiTags('Request')
@Controller('records')
export class RecordsController {
  constructor(
    private readonly service: RecordsService,
  ) {}

  /** รายการ (?deviceId=&cat=&page=&limit=) — body เป็น array ของหน้านั้น, ยอดรวมอยู่ใน header X-Total-Count */
  @Get()
  async findAll(
    @Query() filter: RecordFilterDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { items, total, page, limit } = await this.service.findAll(filter);
    res.setHeader('X-Total-Count', String(total));
    res.setHeader('X-Page', String(page));
    res.setHeader('X-Limit', String(limit));
    return items;
  }

  /** งานที่กำลังจะมาถึง (Home) */
  @Get('upcoming')
  async upcoming(@CurrentUser() user: AuthUser) {
    return this.service.upcoming(user);
  }

  /** รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ */
  @Get('nearest/:deviceId')
  pickNearest(@Param('deviceId') deviceId: string) {
    return this.service.findNearest(deviceId);
  }

  /** รายละเอียดรายการ */
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  /** เพิ่มรายการ — คืน { id } */
  @Post()
  @RequirePermissions('records.edit')
  create(@Body() dto: CreateRecordDto, @CurrentUser() user: AuthUser) {
    return this.service.create(dto, user);
  }

  /** Edit ส่วน Request */
  @Patch(':id/request')
  @RequirePermissions('records.edit')
  @HttpCode(204)
  updateRequest(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRequestSectionDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.updateRequestSection(id, dto, user);
  }

  /** Edit ส่วน Inspection Details */
  @Patch(':id/inspection')
  @RequirePermissions('records.edit')
  @HttpCode(204)
  updateInspection(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: unknown,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.updateInspection(id, data, user);
  }

  /** Edit ส่วน Service Person */
  @Patch(':id/service')
  @RequirePermissions('records.edit')
  @HttpCode(204)
  updateServicePerson(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: SignatureBlockDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.updateSignature(id, 'service', dto, user);
  }

  /** Edit ส่วน Customer */
  @Patch(':id/customer')
  @RequirePermissions('records.edit')
  @HttpCode(204)
  updateCustomer(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: SignatureBlockDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.updateSignature(id, 'customer', dto, user);
  }

  /** Duplicate เป็นวันใหม่ — คืน { id } */
  @Post(':id/duplicate')
  @RequirePermissions('records.edit')
  duplicate(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DuplicateRecordDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.duplicate(id, dto.date, user);
  }

  /** Mark as Completed (Admin) */
  @Post(':id/complete')
  @RequirePermissions('records.approve')
  @HttpCode(204)
  markCompleted(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.markCompleted(id, user);
  }

  /** ช่างส่งงาน -> รอการยืนยัน */
  @Post(':id/submit')
  @RequirePermissions('records.submit')
  @HttpCode(204)
  submit(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.submit(id, user);
  }

  /** Admin ยืนยันงาน -> เสร็จสิ้น */
  @Post(':id/confirm')
  @RequirePermissions('records.approve')
  @HttpCode(204)
  confirm(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.confirm(id, user);
  }

  /** Admin ส่งงานกลับให้ช่างแก้ -> กำลังดำเนินการ */
  @Post(':id/reject')
  @RequirePermissions('records.approve')
  @HttpCode(204)
  reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: RejectRecordDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.reject(id, dto.note, user);
  }

  /** Export (ไฟล์ JSON) */
  @Get(':id/export')
  async exportRecord(@Param('id', ParseUUIDPipe) id: string) {
    const json = await this.service.exportJson(id);
    return new StreamableFile(Buffer.from(json, 'utf8'), {
      type: 'application/json; charset=utf-8',
      disposition: `attachment; filename="request-${id}.json"`,
    });
  }

  /** Delete (Admin) */
  @Delete(':id')
  @RequirePermissions('records.delete')
  @HttpCode(204)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.remove(id, user);
  }
}
