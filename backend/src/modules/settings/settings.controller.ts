import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { SettingsService } from './settings.service.ts';
import { CreateSettingsDto } from './dto/create-settings.dto.ts';
import { UpdateSettingsDto } from './dto/update-settings.dto.ts';
import { QuerySettingsDto } from './dto/query-settings.dto.ts';

/** System Settings + Reference Data + Notification Rules — /settings */
@Controller('settings')
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QuerySettingsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateSettingsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSettingsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
