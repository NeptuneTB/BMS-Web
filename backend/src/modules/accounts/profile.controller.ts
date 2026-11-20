import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { AccountsService } from './accounts.service.js';
import { UpdateAccountDto } from './dto/update-account.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';

/** My Account: Edit profile + Change password (ทุกบทบาท) */
@Controller('profile')
export class ProfileController {
  constructor(private readonly service: AccountsService) {}

  /** ข้อมูลโปรไฟล์ตัวเอง */
  @Get()
  getProfile() {
    // TODO
  }

  /** แก้ไขโปรไฟล์ */
  @Patch()
  updateProfile(@Body() dto: UpdateAccountDto) {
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
