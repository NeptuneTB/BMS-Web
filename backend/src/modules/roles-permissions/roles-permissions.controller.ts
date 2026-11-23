import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { RolesPermissionsService } from './roles-permissions.service.ts';
import { CreateRolesPermissionsDto } from './dto/create-roles-permissions.dto.ts';
import { UpdateRolesPermissionsDto } from './dto/update-roles-permissions.dto.ts';
import { QueryRolesPermissionsDto } from './dto/query-roles-permissions.dto.ts';

/** Role / Permission / Data Scope (RBAC) — /roles */
@Controller('roles')
export class RolesPermissionsController {
  constructor(private readonly service: RolesPermissionsService) {}

  /** รายการ */
  @Get()
  findAll(@Query() query: QueryRolesPermissionsDto) {
    // TODO
  }

  /** รายละเอียด */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** สร้าง */
  @Post()
  create(@Body() dto: CreateRolesPermissionsDto) {
    // TODO
  }

  /** แก้ไข */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRolesPermissionsDto) {
    // TODO
  }

  /** ลบ */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }

  /** permission ทั้งหมด */
  @Get('permissions/all')
  listPermissions() {
    // TODO
  }

  /** กำหนด permission */
  @Put(':id/permissions')
  setRolePermissions(@Param('id') id: string, @Body() dto: UpdateRolesPermissionsDto) {
    // TODO
  }
}
