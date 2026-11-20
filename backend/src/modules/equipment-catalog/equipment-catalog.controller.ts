import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { EquipmentCatalogService } from './equipment-catalog.service.js';
import { CreateEquipmentCatalogDto } from './dto/create-equipment-catalog.dto.js';
import { UpdateEquipmentCatalogDto } from './dto/update-equipment-catalog.dto.js';
import { QueryEquipmentCatalogDto } from './dto/query-equipment-catalog.dto.js';

/** Category / Type / Manufacturer / Model ของอุปกรณ์ — /equipment-catalog */
@Controller('equipment-catalog')
export class EquipmentCatalogController {
  constructor(private readonly service: EquipmentCatalogService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryEquipmentCatalogDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateEquipmentCatalogDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEquipmentCatalogDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
