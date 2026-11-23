/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอของหน้า My Account (/profile): ดู/แก้ข้อมูลตัวเอง เปลี่ยนรหัสผ่าน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/users/dto/change-password.dto.ts
 *   - modules/users/dto/update-user.dto.ts
 *   - modules/users/users.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/users/users.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service.ts';
import { UpdateUserDto } from './dto/update-user.dto.ts';
import { ChangePasswordDto } from './dto/change-password.dto.ts';

/** My User: Edit profile + Change password (ทุกบทบาท) */
@Controller('profile')
export class ProfileController {
  constructor(private readonly service: UsersService) {}

  /** ข้อมูลโปรไฟล์ตัวเอง */
  @Get()
  getProfile() {
    // TODO
  }

  /** แก้ไขโปรไฟล์ */
  @Patch()
  updateProfile(@Body() dto: UpdateUserDto) {
    // TODO
  }

  /** อัปโหลดรูปโปรไฟล์ */
  @Post('avatar')
  uploadAvatar() {
    // TODO
  }

  /** เปลี่ยนรหัสผ่าน */
  @Post('change-password')
  changePassword(@Body() dto: ChangePasswordDto) {
    // TODO
  }
}
