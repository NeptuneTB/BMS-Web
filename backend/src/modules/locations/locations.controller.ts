import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { LocationsService } from './locations.service.ts';
import { CreateLocationsDto } from './dto/create-locations.dto.ts';
import { UpdateLocationsDto } from './dto/update-locations.dto.ts';
import { QueryLocationsDto } from './dto/query-locations.dto.ts';

/** พื้นที่ติดตั้งอุปกรณ์ (ห้อง / โซน) — /locations */
@Controller('locations')
export class LocationsController {
  constructor(private readonly service: LocationsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryLocationsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateLocationsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateLocationsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** โครงสร้างพื้นที่แบบ tree */
  @Get('tree')
  tree(@Query('siteId') siteId?: string) {
    // TODO
  }
}
