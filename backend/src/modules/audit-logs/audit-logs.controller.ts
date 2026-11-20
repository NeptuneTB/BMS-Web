import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service.js';
import { CreateAuditLogsDto } from './dto/create-audit-logs.dto.js';
import { UpdateAuditLogsDto } from './dto/update-audit-logs.dto.js';
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto.js';

/** Audit Log (อ่านอย่างเดียวจาก API) — /audit-logs */
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly service: AuditLogsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryAuditLogsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateAuditLogsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAuditLogsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
