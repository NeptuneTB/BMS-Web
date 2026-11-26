import { createHmac, timingSafeEqual } from 'node:crypto';

/** ข้อมูลใน token ล็อกอิน: รหัสผู้ใช้, รุ่นของ token (ตรงกับ users.token_version), เวลาหมดอายุ (วินาที) */
export interface TokenPayload {
  sub: string;
  ver: number;
  exp: number;
}

const b64url = (buf: Buffer | string) => Buffer.from(buf).toString('base64url');

/** แปลง "15m" / "12h" / "1d" / "3600" เป็นวินาที */
export function parseDuration(s: string): number {
  const m = /^(\d+)\s*([smhd]?)$/.exec(s.trim());
  if (!m) throw new Error(`รูปแบบเวลาไม่ถูกต้อง: ${s}`);
  const n = Number(m[1]);
  return (
    n *
    ({ '': 1, s: 1, m: 60, h: 3600, d: 86400 } as const)[
      m[2] as '' | 's' | 'm' | 'h' | 'd'
    ]
  );
}

/** สร้าง token แบบ HMAC-SHA256 (รูปแบบ payload.signature) */
export function signToken(payload: TokenPayload, secret: string): string {
  const body = b64url(JSON.stringify(payload));
  const sig = b64url(createHmac('sha256', secret).update(body).digest());
  return `${body}.${sig}`;
}

/** ตรวจลายเซ็นและวันหมดอายุ — ไม่ผ่านคืน null */
export function verifyToken(
  token: string,
  secret: string,
  nowSec = Math.floor(Date.now() / 1000),
): TokenPayload | null {
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = createHmac('sha256', secret).update(body).digest();
  const given = Buffer.from(sig, 'base64url');
  if (given.length !== expected.length || !timingSafeEqual(given, expected))
    return null;
  try {
    const p = JSON.parse(
      Buffer.from(body, 'base64url').toString('utf8'),
    ) as TokenPayload;
    if (
      typeof p.sub !== 'string' ||
      typeof p.ver !== 'number' ||
      typeof p.exp !== 'number' ||
      p.exp <= nowSec
    )
      return null;
    return p;
  } catch {
    return null;
  }
}

/** อ่านค่า cookie ตามชื่อจาก header Cookie */
export function readCookie(
  header: string | undefined,
  name: string,
): string | null {
  if (!header) return null;
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name)
      return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}
