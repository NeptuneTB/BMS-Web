import { afterEach, describe, expect, it } from 'vitest';
import type { Request, Response } from 'express';
import { appConfig } from '../../config/app.config.ts';
import { parseDuration } from '../../common/utils/token.util.ts';
import { SessionService } from './session.service.ts';

describe('SessionService — cookie Secure', () => {
  const original = appConfig.cookieSecure;
  const service = new SessionService();
  afterEach(() => {
    appConfig.cookieSecure = original;
  });

  const issueWith = (secure: boolean | undefined) => {
    let options: { secure?: boolean } = {};
    const res = {
      cookie: (_n: string, _v: string, o: { secure?: boolean }) => (options = o),
    } as unknown as Response;
    service.issue(res, 'u1', 0, secure === undefined ? undefined : ({ secure } as Request));
    return options.secure;
  };

  it('auto: เข้าทาง HTTPS (Cloudflare Tunnel) → Secure', () => {
    appConfig.cookieSecure = 'auto';
    expect(issueWith(true)).toBe(true);
  });

  it('auto: เข้าทาง HTTP ในแลน → ไม่ Secure (ไม่งั้นเบราว์เซอร์ไม่เก็บ cookie ล็อกอินไม่ติด)', () => {
    appConfig.cookieSecure = 'auto';
    expect(issueWith(false)).toBe(false);
    expect(issueWith(undefined)).toBe(false);
  });

  it('true / false: ตายตัว ไม่ดูคำขอ', () => {
    appConfig.cookieSecure = true;
    expect(issueWith(false)).toBe(true);
    appConfig.cookieSecure = false;
    expect(issueWith(true)).toBe(false);
  });

  it('ลบ cookie ใช้กฎเดียวกัน', () => {
    appConfig.cookieSecure = 'auto';
    let options: { secure?: boolean } = {};
    const res = {
      clearCookie: (_n: string, o: { secure?: boolean }) => (options = o),
    } as unknown as Response;
    service.clear(res, { secure: true } as Request);
    expect(options.secure).toBe(true);
    service.clear(res, { secure: false } as Request);
    expect(options.secure).toBe(false);
  });

  describe('sliding session', () => {
    const now = 1_000_000;
    const ttl = parseDuration(appConfig.jwtExpiresIn);
    const run = (exp: number) => {
      let issued = false;
      const res = { cookie: () => (issued = true) } as unknown as Response;
      const renewed = service.renewIfNeeded(res, { id: 'u1', tokenVersion: 0 }, exp, undefined, now);
      return { renewed, issued };
    };

    it('เหลืออายุเกินครึ่ง -> ไม่ออก cookie ใหม่', () => {
      expect(run(now + ttl)).toEqual({ renewed: false, issued: false });
    });

    it('เหลืออายุไม่ถึงครึ่ง -> ออก cookie ใหม่', () => {
      expect(run(now + ttl / 2 - 1)).toEqual({ renewed: true, issued: true });
    });
  });
});
