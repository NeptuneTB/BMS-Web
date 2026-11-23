import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { InspectionTemplatesService } from './inspection-templates.service.ts';
import { CreateInspectionTemplatesDto } from './dto/create-inspection-templates.dto.ts';
import { UpdateInspectionTemplatesDto } from './dto/update-inspection-templates.dto.ts';
import { QueryInspectionTemplatesDto } from './dto/query-inspection-templates.dto.ts';

/** แม่แบบ Checklist การตรวจ — /inspection-templates */
@Controller('inspection-templates')
export class InspectionTemplatesController {
  constructor(private readonly service: InspectionTemplatesService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryInspectionTemplatesDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateInspectionTemplatesDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateInspectionTemplatesDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** เพิ่มหัวข้อ */
  @Post(':id/items')
  addItem(@Param('id') id: string, @Body() dto: CreateInspectionTemplatesDto) {
    // TODO
  }

  /** ออกเวอร์ชันใหม่ */
  @Post(':id/publish')
  publishVersion(@Param('id') id: string) {
    // TODO
  }
}
