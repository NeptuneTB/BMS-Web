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
