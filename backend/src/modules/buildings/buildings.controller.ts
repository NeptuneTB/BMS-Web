import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { BuildingsService } from './buildings.service.js';
import { CreateBuildingsDto } from './dto/create-buildings.dto.js';
import { UpdateBuildingsDto } from './dto/update-buildings.dto.js';
import { QueryBuildingsDto } from './dto/query-buildings.dto.js';

/** อาคาร / ชั้น / ห้อง — /buildings */
@Controller('buildings')
export class BuildingsController {
  constructor(private readonly service: BuildingsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryBuildingsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateBuildingsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBuildingsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** ชั้นในอาคาร */
  @Get(':id/floors')
  listFloors(@Param('id') id: string) {
    // TODO
  }

  /** เพิ่มชั้น */
  @Post(':id/floors')
  createFloor(@Param('id') id: string, @Body() dto: CreateBuildingsDto) {
    // TODO
  }

  /** ห้องในชั้น */
  @Get('floors/:floorId/rooms')
  listRooms(@Param('floorId') floorId: string) {
    // TODO
  }

  /** เพิ่มห้อง */
  @Post('floors/:floorId/rooms')
  createRoom(@Param('floorId') floorId: string, @Body() dto: CreateBuildingsDto) {
    // TODO
  }
}
