/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประตูรับคำขอจากหน้าเว็บของ "การเข้าสู่ระบบ" — กำหนดว่า URL ไหน (เช่น GET / POST) จะเรียกฟังก์ชันอะไร
 *   แล้วส่งงานต่อให้ service ทำจริง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/auth/auth.service.ts
 *   - modules/auth/dto/login.dto.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/auth/auth.module.ts
 * ── จบคู่มือไฟล์ ──
 */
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
