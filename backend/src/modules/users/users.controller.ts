/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "บัญชีผู้ใช้" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/users/dto/change-password.dto.ts
 *   - modules/users/dto/create-user.dto.ts
 *   - modules/users/dto/update-user.dto.ts
 *   - modules/users/users.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/users/users.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.ts';
import { CreateUserDto } from './dto/create-user.dto.ts';
import { UpdateUserDto } from './dto/update-user.dto.ts';
import { ResetPasswordDto } from './dto/change-password.dto.ts';

/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin (เฉพาะ Admin) */
@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  /** รายการบัญชีตามบทบาท (?role=tech|user|admin) */
  @Get()
  findAll(@Query('role') role?: string) {
    // TODO
  }

  /** ดูบัญชี */
  @Get(':id')
  findOne(@Param('id') id: string) {
    // TODO
  }

  /** เพิ่มบัญชี */
  @Post()
  create(@Body() dto: CreateUserDto) {
    // TODO
  }

  /** แก้ไขบัญชี */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    // TODO
  }

  /** ระงับบัญชี */
  @Patch(':id/suspend')
  suspend(@Param('id') id: string) {
    // TODO
  }

  /** เปิดใช้งานบัญชี */
  @Patch(':id/activate')
  activate(@Param('id') id: string) {
    // TODO
  }

  /** รีเซ็ตรหัสผ่าน */
  @Post(':id/reset-password')
  resetPassword(@Param('id') id: string, @Body() dto: ResetPasswordDto) {
    // TODO
  }

  /** ลบบัญชี */
  @Delete(':id')
  remove(@Param('id') id: string) {
    // TODO
  }
}
