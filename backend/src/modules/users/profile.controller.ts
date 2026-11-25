import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Patch,
  Post,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiFileUpload } from '../../common/decorators/api-file.decorator.ts';
import type { Request, Response } from 'express';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { SessionService } from '../auth/session.service.ts';
import { ChangePasswordDto } from './dto/change-password.dto.ts';
import { UpdateProfileDto } from './dto/update-user.dto.ts';
import { UsersService } from './users.service.ts';

/** ไฟล์ที่ multer รับมา (เก็บในหน่วยความจำ) */
type UploadedFileLike = { buffer: Buffer; mimetype: string; size: number };

/** My Account: Edit profile + Change password (ทุกบทบาท) */
@ApiTags('บัญชีผู้ใช้')
@Controller('profile')
export class ProfileController {
  constructor(
    private readonly service: UsersService,
    private readonly session: SessionService,
  ) {}

  /** ข้อมูลโปรไฟล์ตัวเอง */
  @Get()
  getProfile(@CurrentUser() user: AuthUser) {
    return this.service.findById(user.id);
  }

  /** แก้ไขโปรไฟล์ */
  @Patch()
  updateProfile(@Body() dto: UpdateProfileDto, @CurrentUser() user: AuthUser) {
    return this.service.updateProfile(user.id, dto);
  }

  /** อัปโหลดรูปโปรไฟล์ (multipart field "file") */
  @Post('avatar')
  @ApiFileUpload('JPEG / PNG / WebP ไม่เกิน 300 KB')
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: 1024 * 1024, files: 1 } }),
  )
  uploadAvatar(
    @UploadedFile() file: UploadedFileLike | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.updateAvatar(user.id, file);
  }

  /** เปลี่ยนรหัสผ่าน — session อื่นถูกตัด ส่วนเครื่องนี้ได้ cookie ใหม่ */
  @Post('password')
  @HttpCode(204)
  async changePassword(
    @Body() dto: ChangePasswordDto,
    @CurrentUser() user: AuthUser,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const u = await this.service.changePassword(
      user.id,
      dto.oldPassword,
      dto.newPassword,
    );
    this.session.issue(res, u.id, u.tokenVersion, req);
  }
}
