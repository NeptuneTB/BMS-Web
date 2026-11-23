/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "บทบาทและสิทธิ์" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/roles-permissions/dto/create-roles-permissions.dto.ts
 *   - modules/roles-permissions/dto/query-roles-permissions.dto.ts
 *   - modules/roles-permissions/dto/update-roles-permissions.dto.ts
 *   - modules/roles-permissions/roles-permissions.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/roles-permissions/roles-permissions.module.ts
 * ── จบคู่มือไฟล์ ──
 */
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
