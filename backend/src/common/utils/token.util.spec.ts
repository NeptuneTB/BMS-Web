import { describe, expect, it } from 'vitest';
import {
  parseDuration,
  readCookie,
  signToken,
  verifyToken,
} from './token.util.ts';

describe('token.util', () => {
  const secret = 'x'.repeat(32);
  const now = 1_800_000_000;

  it('เซ็นแล้วตรวจผ่าน', () => {
    const t = signToken({ sub: 'u1', ver: 2, exp: now + 60 }, secret);
    expect(verifyToken(t, secret, now)).toEqual({
      sub: 'u1',
      ver: 2,
      exp: now + 60,
    });
  });

  it('หมดอายุ / ลายเซ็นผิด / secret ผิด = null', () => {
    const t = signToken({ sub: 'u1', ver: 0, exp: now + 60 }, secret);
    expect(verifyToken(t, secret, now + 61)).toBeNull();
    expect(verifyToken(t.slice(0, -2) + 'AA', secret, now)).toBeNull();
    expect(verifyToken(t, 'y'.repeat(32), now)).toBeNull();
    const [, sig] = t.split('.');
    const forged = Buffer.from(
      JSON.stringify({ sub: 'admin', ver: 0, exp: now + 60 }),
    ).toString('base64url');
    expect(verifyToken(`${forged}.${sig}`, secret, now)).toBeNull();
    expect(verifyToken('garbage', secret, now)).toBeNull();
  });

  it('parseDuration', () => {
    expect(parseDuration('1d')).toBe(86400);
    expect(parseDuration('12h')).toBe(43200);
    expect(parseDuration('15m')).toBe(900);
    expect(parseDuration('30')).toBe(30);
    expect(() => parseDuration('abc')).toThrow();
  });

  it('readCookie', () => {
    expect(readCookie('a=1; bms_session=abc.def; b=2', 'bms_session')).toBe(
      'abc.def',
    );
    expect(readCookie('a=1', 'bms_session')).toBeNull();
    expect(readCookie(undefined, 'x')).toBeNull();
  });
});
