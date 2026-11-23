import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { DevicesService } from './devices.service.ts';
import { UpdateDeviceDto } from './dto/update-device.dto.ts';

/** อุปกรณ์และหมวด */
@Controller('devices')
export class DevicesController {
  constructor(private readonly service: DevicesService) {}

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
  update(@Param('id') id: string, @Body() dto: UpdateDeviceDto) {
    // TODO
  }
}
