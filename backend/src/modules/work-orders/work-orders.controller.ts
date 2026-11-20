import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { WorkOrdersService } from './work-orders.service.js';
import { CreateWorkOrdersDto } from './dto/create-work-orders.dto.js';
import { UpdateWorkOrdersDto } from './dto/update-work-orders.dto.js';
import { QueryWorkOrdersDto } from './dto/query-work-orders.dto.js';

/** แจ้งซ่อม / Work Order / มอบหมาย / ติดตามสถานะ — /work-orders */
@Controller('work-orders')
export class WorkOrdersController {
  constructor(private readonly service: WorkOrdersService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryWorkOrdersDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateWorkOrdersDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** เปลี่ยนสถานะ */
  @Post(':id/status')
  changeStatus(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }

  /** มอบหมาย */
  @Post(':id/assign')
  assign(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }

  /** เพิ่ม task */
  @Post(':id/tasks')
  addTask(@Param('id') id: string, @Body() dto: CreateWorkOrdersDto) {
    // TODO
  }

  /** บันทึกการซ่อม */
  @Post(':id/notes')
  addRepairNote(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }

  /** ตรวจรับงาน */
  @Post(':id/verify')
  verify(@Param('id') id: string) {
    // TODO
  }

  /** ปิดงาน */
  @Post(':id/close')
  close(@Param('id') id: string) {
    // TODO
  }

  /** ประวัติซ่อม */
  @Get('history/:equipmentId')
  history(@Param('equipmentId') equipmentId: string) {
    // TODO
  }
}
