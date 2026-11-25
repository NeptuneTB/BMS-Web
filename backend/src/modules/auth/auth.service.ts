import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import {
  DUMMY_HASH,
  verifyPassword,
} from '../../common/utils/password.util.ts';
import { appConfig } from '../../config/app.config.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { toPublicUser, UsersRepository } from '../users/users.repository.ts';

const INVALID = 'Username หรือ Password ไม่ถูกต้อง';
/** จำกัดจำนวนครั้งล็อกอินผิดต่อ IP (นอกเหนือจากล็อกบัญชี) — ด่านแรกอยู่ที่ rate limit ของ Nginx */
const IP_MAX_FAILURES = 30;
const IP_WINDOW_MS = 15 * 60 * 1000;

/** เข้าสู่ระบบ / ออกจากระบบ */
@Injectable()
export class AuthService {
  private readonly ipFailures = new Map<
    string,
    { count: number; resetAt: number }
  >();

  constructor(
    private readonly users: UsersRepository,
    private readonly audit: AuditLogsService,
  ) {}

  /** ตรวจ username/password, บัญชีไม่ถูกระงับ/ไม่ถูกล็อก แล้วคืนบัญชี (controller ออก cookie) */
  async login(username: string, password: string, ip: string | null) {
    this.assertIpAllowed(ip);
    const name = username.trim().toLowerCase();
    const u = await this.users.findByUsername(name);
    const ok = await verifyPassword(password, u?.passwordHash ?? DUMMY_HASH);
    const now = new Date();

    if (u?.lockedUntil && u.lockedUntil > now) {
      await this.audit.record({
        actor: name,
        action: 'auth.login-locked',
        entityType: 'user',
        entityId: u.id,
        ip,
      });
      throw new ForbiddenException(
        `บัญชีถูกล็อกชั่วคราวเพราะใส่รหัสผ่านผิดหลายครั้ง กรุณาลองใหม่ภายหลัง`,
      );
    }
    if (!u || !ok) {
      this.recordIpFailure(ip);
      if (u) {
        const failed = u.failedLogins + 1;
        const lock = failed >= appConfig.loginMaxFailures;
        await this.users.update(u.id, {
          failedLogins: lock ? 0 : failed,
          lockedUntil: lock
            ? new Date(now.getTime() + appConfig.loginLockMinutes * 60_000)
            : null,
        });
        await this.audit.record({
          actor: name,
          action: lock ? 'auth.locked' : 'auth.login-failed',
          entityType: 'user',
          entityId: u.id,
          ip,
        });
      } else {
        await this.audit.record({
          actor: name,
          action: 'auth.login-failed',
          entityType: 'user',
          ip,
        });
      }
      throw new UnauthorizedException(INVALID);
    }
    if (!u.active)
      throw new ForbiddenException('บัญชีนี้ถูกระงับการใช้งาน กรุณาติดต่อ Admin');

    const updated =
      u.failedLogins || u.lockedUntil
        ? await this.users.update(u.id, { failedLogins: 0, lockedUntil: null })
        : u;
    await this.audit.record({
      actor: u.username,
      action: 'auth.login',
      entityType: 'user',
      entityId: u.id,
      ip,
    });
    return updated;
  }

  /** ข้อมูลบัญชีที่ล็อกอินอยู่ */
  async me(userId: string) {
    const u = await this.users.findById(userId);
    return u ? toPublicUser(u) : null;
  }

  async logout(username: string | null, ip: string | null) {
    if (username)
      await this.audit.record({
        actor: username,
        action: 'auth.logout',
        entityType: 'user',
        ip,
      });
  }

  private assertIpAllowed(ip: string | null) {
    if (!ip) return;
    const e = this.ipFailures.get(ip);
    if (e && e.resetAt > Date.now() && e.count >= IP_MAX_FAILURES)
      throw new ForbiddenException('ล็อกอินผิดหลายครั้งเกินไป กรุณาลองใหม่ภายหลัง');
  }

  private recordIpFailure(ip: string | null) {
    if (!ip) return;
    const now = Date.now();
    const e = this.ipFailures.get(ip);
    if (!e || e.resetAt <= now)
      this.ipFailures.set(ip, { count: 1, resetAt: now + IP_WINDOW_MS });
    else e.count++;
    if (this.ipFailures.size > 10_000)
      for (const [k, v] of this.ipFailures)
        if (v.resetAt <= now) this.ipFailures.delete(k);
  }
}
