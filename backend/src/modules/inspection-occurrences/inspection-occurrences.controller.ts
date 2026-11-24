import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
import { CreateInspectionOccurrencesDto } from './dto/create-inspection-occurrences.dto.ts';
import { UpdateInspectionOccurrencesDto } from './dto/update-inspection-occurrences.dto.ts';
import { QueryInspectionOccurrencesDto } from './dto/query-inspection-occurrences.dto.ts';

/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล — /inspection-occurrences */
@Controller('inspection-occurrences')
export class InspectionOccurrencesController {
  constructor(private readonly service: InspectionOccurrencesService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryInspectionOccurrencesDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateInspectionOccurrencesDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** มอบหมาย */
  @Post(':id/assign')
  assign(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** เริ่มตรวจ */
  @Post(':id/start')
  start(@Param('id') id: string) {
    // TODO
  }

  /** บันทึกผลตรวจ */
  @Put(':id/result')
  saveResult(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ปิดรอบตรวจ */
  @Post(':id/complete')
  complete(@Param('id') id: string) {
    // TODO
  }

  /** เลื่อนกำหนด */
  @Post(':id/reschedule')
  reschedule(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ข้ามรอบ */
  @Post(':id/skip')
  skip(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }

  /** ยกเลิกรอบ */
  @Post(':id/cancel')
  cancel(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
}
