/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "งานซ่อม (Work Order)" — กำหนดว่า URL ไหน (เช่น GET / POST)
 *   จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/work-orders/dto/create-work-orders.dto.ts
 *   - modules/work-orders/dto/query-work-orders.dto.ts
 *   - modules/work-orders/dto/update-work-orders.dto.ts
 *   - modules/work-orders/work-orders.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/work-orders/work-orders.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { WorkOrdersService } from './work-orders.service.ts';
import { CreateWorkOrdersDto } from './dto/create-work-orders.dto.ts';
import { UpdateWorkOrdersDto } from './dto/update-work-orders.dto.ts';
import { QueryWorkOrdersDto } from './dto/query-work-orders.dto.ts';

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
