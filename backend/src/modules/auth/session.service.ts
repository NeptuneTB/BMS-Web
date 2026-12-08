import { Injectable } from '@nestjs/common';
import type { Request, Response } from 'express';
import { appConfig } from '../../config/app.config.ts';
import { parseDuration, signToken } from '../../common/utils/token.util.ts';

/**
 * ออก / ลบ cookie ล็อกอิน
 * - HttpOnly: JavaScript ฝั่งหน้าเว็บอ่าน token ไม่ได้ (กันขโมยผ่าน XSS)
 * - SameSite=Strict: เว็บอื่นส่งคำขอพร้อม cookie นี้ไม่ได้ (กัน CSRF)
 * - Secure: ส่งเฉพาะ HTTPS — COOKIE_SECURE=auto ตั้งตามคำขอ (เข้าทาง HTTPS ผ่าน Cloudflare Tunnel = Secure, เข้าทาง HTTP ในแลน = ไม่ Secure)
 */
@Injectable()
export class SessionService {
  /** cookie นี้ต้องมี Secure หรือไม่ — auto ดูจากโปรโตคอลที่ผู้ใช้เข้ามา (Nginx ส่งมาใน X-Forwarded-Proto) */
  isSecure(req?: Pick<Request, 'secure'>): boolean {
    const mode = appConfig.cookieSecure;
    return mode === 'auto' ? req?.secure === true : mode;
  }

  issue(res: Response, userId: string, tokenVersion: number, req?: Request) {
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
      secure: this.isSecure(req),
      sameSite: 'strict',
      path: '/',
      maxAge: ttl * 1000,
    });
  }

  /** Sliding session: token เหลืออายุน้อยกว่าครึ่งหนึ่งของอายุเต็ม -> ออก cookie ใหม่ (ผู้ใช้ที่ใช้งานอยู่จึงไม่ถูกตัดทุก JWT_EXPIRES_IN) */
  renewIfNeeded(
    res: Response,
    user: { id: string; tokenVersion: number },
    exp: number,
    req?: Request,
    nowSec = Math.floor(Date.now() / 1000),
  ): boolean {
    const ttl = parseDuration(appConfig.jwtExpiresIn);
    if (exp - nowSec >= ttl / 2) return false;
    this.issue(res, user.id, user.tokenVersion, req);
    return true;
  }

  clear(res: Response, req?: Request) {
    res.clearCookie(appConfig.sessionCookie, {
      httpOnly: true,
      secure: this.isSecure(req),
      sameSite: 'strict',
      path: '/',
    });
  }
}
