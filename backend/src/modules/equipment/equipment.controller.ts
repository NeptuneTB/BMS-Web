import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { EquipmentService } from './equipment.service.ts';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.ts';

/** อุปกรณ์และหมวด */
@Controller('equipment')
export class EquipmentController {
  constructor(private readonly service: EquipmentService) {}

  /** หมวดอุปกรณ์ */
  @Get('categories')
  getCategories() {
    // TODO
  }

  /** โครงฟอร์มตรวจสอบ */
  @Get('forms/:formType')
  getInspectionForm(@Param('formType') formType: string) {
    // TODO
  }

  /** รายการอุปกรณ์ (?cat=ups) */
  @Get()
  findAll(@Query('cat') cat?: string) {
    // TODO
  }

  /** อุปกรณ์ 1 ตัว */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** ตัวเลือก Service */
  @Get(':id/services')
  getServiceOptions(@Param('id') id: string) {
    // TODO
  }

  /** แก้ไขรายละเอียดอุปกรณ์ */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEquipmentDto) {
    // TODO
  }
}
