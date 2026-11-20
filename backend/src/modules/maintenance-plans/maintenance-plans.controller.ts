import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { MaintenancePlansService } from './maintenance-plans.service.js';
import { CreateMaintenancePlansDto } from './dto/create-maintenance-plans.dto.js';
import { UpdateMaintenancePlansDto } from './dto/update-maintenance-plans.dto.js';
import { QueryMaintenancePlansDto } from './dto/query-maintenance-plans.dto.js';

/** แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence) — /maintenance-plans */
@Controller('maintenance-plans')
export class MaintenancePlansController {
  constructor(private readonly service: MaintenancePlansService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryMaintenancePlansDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateMaintenancePlansDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMaintenancePlansDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** เปิดใช้แผน */
  @Post(':id/activate')
  activate(@Param('id') id: string) {
    // TODO
  }

  /** ระงับแผน */
  @Post(':id/suspend')
  suspend(@Param('id') id: string) {
    // TODO
  }

  /** ดูรอบตรวจล่วงหน้า */
  @Get(':id/preview')
  previewOccurrences(@Param('id') id: string, @Query('until') until: string) {
    // TODO
  }
}
