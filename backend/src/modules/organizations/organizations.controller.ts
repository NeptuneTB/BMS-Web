import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { OrganizationsService } from './organizations.service.js';
import { CreateOrganizationsDto } from './dto/create-organizations.dto.js';
import { UpdateOrganizationsDto } from './dto/update-organizations.dto.js';
import { QueryOrganizationsDto } from './dto/query-organizations.dto.js';

/** องค์กร / Site — /organizations */
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly service: OrganizationsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryOrganizationsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateOrganizationsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateOrganizationsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** Site ขององค์กร */
  @Get(':id/sites')
  listSites(@Param('id') id: string) {
    // TODO
  }

  /** เพิ่ม Site */
  @Post(':id/sites')
  createSite(@Param('id') id: string, @Body() dto: CreateOrganizationsDto) {
    // TODO
  }
}
