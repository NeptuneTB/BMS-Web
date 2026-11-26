import { Injectable } from '@nestjs/common';
import type { Request, Response } from 'express';
import { appConfig } from '../../config/app.config.ts';
import { parseDuration, signToken } from '../../common/utils/token.util.ts';

/**
 * ออก / ลบ cookie ล็อกอิน
 * - HttpOnly: JavaScript ฝั่งหน้าเว็บอ่าน token ไม่ได้ (กันขโมยผ่าน XSS)
 * - SameSite=Strict: เว็บอื่นส่งคำขอพร้อม cookie นี้ไม่ได้ (กัน CSRF)
 * - Secure: ส่งเฉพาะ HTTPS (production)
 */
@Injectable()
export class SessionService {
  issue(res: Response, userId: string, tokenVersion: number, _req?: Request) {
    const ttl = parseDuration(appConfig.jwtExpiresIn);
    const token = signToken(
      {
        sub: userId,
        ver: tokenVersion,
        exp: Math.floor(Date.now() / 1000) + ttl,
      },
      appConfig.jwtSecret,
    );
    res.cookie(appConfig.sessionCookie, token, {
      httpOnly: true,
      secure: appConfig.cookieSecure,
      sameSite: 'strict',
      path: '/',
      maxAge: ttl * 1000,
    });
  }

  clear(res: Response) {
    res.clearCookie(appConfig.sessionCookie, {
      httpOnly: true,
      secure: appConfig.cookieSecure,
      sameSite: 'strict',
      path: '/',
    });
  }
}
