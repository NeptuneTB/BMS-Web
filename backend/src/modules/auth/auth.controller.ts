import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service.ts';
import { LoginDto } from './dto/login.dto.ts';

/** POST /auth/login, /auth/logout, GET /auth/me */
@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  /** เข้าสู่ระบบ */
  @Post('login')
  login(@Body() dto: LoginDto) {
    // TODO
  }

  /** ออกจากระบบ */
  @Post('logout')
  logout() {
    // TODO
  }

  /** บัญชีที่ล็อกอินอยู่ */
  @Get('me')
  me() {
    // TODO
  }
}
