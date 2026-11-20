import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { AccountsService } from './accounts.service.js';
import { CreateAccountDto } from './dto/create-account.dto.js';
import { UpdateAccountDto } from './dto/update-account.dto.js';
import { ResetPasswordDto } from './dto/change-password.dto.js';

/** จัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin (เฉพาะ Admin) */
@Controller('accounts')
export class AccountsController {
  constructor(private readonly service: AccountsService) {}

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
  create(@Body() dto: CreateAccountDto) {
    // TODO
  }

  /** แก้ไขบัญชี */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateAccountDto) {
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
