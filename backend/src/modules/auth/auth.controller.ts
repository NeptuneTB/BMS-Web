import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { Public } from '../../common/decorators/public.decorator.ts';
import { toPublicUser } from '../users/users.repository.ts';
import { AuthService } from './auth.service.ts';
import { LoginDto } from './dto/login.dto.ts';
import { PermissionsService } from '../roles-permissions/permissions.service.ts';
import { SessionService } from './session.service.ts';

/** POST /auth/login, /auth/logout, GET /auth/me */
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly service: AuthService,
    private readonly session: SessionService,
    private readonly perms: PermissionsService,
  ) {}

  /** เข้าสู่ระบบ — ตั้ง cookie HttpOnly แล้วคืนบัญชี */
  @Public()
  @Post('login')
  @HttpCode(200)
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const u = await this.service.login(
      dto.username,
      dto.password,
      req.ip ?? null,
    );
    this.session.issue(res, u.id, u.tokenVersion, req);
    return {
      ...toPublicUser(u),
      permissions: await this.perms.forRole(u.role),
    };
  }

  /** ออกจากระบบ (ลบ cookie) */
  @Public()
  @Post('logout')
  @HttpCode(204)
  async logout(
    @CurrentUser() user: AuthUser | undefined,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.session.clear(res);
    await this.service.logout(user?.username ?? null, req.ip ?? null);
  }

  /** บัญชีที่ล็อกอินอยู่ (ยังไม่ล็อกอิน = null) */
  @Public()
  @Get('me')
  async me(@CurrentUser() user: AuthUser | undefined) {
    if (!user) return null;
    const u = await this.service.me(user.id);
    // สิทธิ์ตามบทบาท — หน้าเว็บใช้ซ่อน/แสดงเมนู (backend ตรวจซ้ำทุกครั้ง)
    return u ? { ...u, permissions: user.permissions } : null;
  }
}
