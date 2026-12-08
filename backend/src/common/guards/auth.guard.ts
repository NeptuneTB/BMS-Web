import {
  Injectable,
  UnauthorizedException,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request, Response } from 'express';
import { appConfig } from '../../config/app.config.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { SessionService } from '../../modules/auth/session.service.ts';
import { PermissionsService } from '../../modules/roles-permissions/permissions.service.ts';
import type { AuthUser } from '../auth/auth-user.ts';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.ts';
import { readCookie, verifyToken } from '../utils/token.util.ts';

/**
 * ยามหน้าประตู API (ใช้กับทุก endpoint ยกเว้นที่ติด @Public)
 * ตรวจ token ใน cookie → บัญชียังใช้งานได้ และรุ่น token ตรงกับในฐานข้อมูล (เปลี่ยนรหัสผ่าน / ระงับแล้ว token เก่าใช้ไม่ได้ทันที)
 * Sliding session: ผู้ใช้ที่ยังใช้งานอยู่ได้ cookie ใหม่ต่ออายุให้เองเมื่อ token เหลืออายุไม่ถึงครึ่ง
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
    private readonly perms: PermissionsService,
    private readonly session: SessionService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context
      .switchToHttp()
      .getRequest<Request & { user?: AuthUser }>();
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const resolved = await this.resolveUser(req);
    const user = resolved?.user ?? null;
    if (resolved) {
      req.user = resolved.user;
      // logout จะลบ cookie เอง จึงไม่ต่ออายุซ้อน
      if (!req.path.endsWith('/auth/logout')) {
        const res = context.switchToHttp().getResponse<Response>();
        this.session.renewIfNeeded(res, resolved.user, resolved.exp, req);
      }
    }
    if (isPublic) return true;
    if (!user) throw new UnauthorizedException('กรุณาเข้าสู่ระบบ');
    return true;
  }

  /** อ่านผู้ใช้จาก cookie (ไม่มี / ไม่ถูกต้อง = null) */
  private async resolveUser(
    req: Request,
  ): Promise<{ user: AuthUser; exp: number } | null> {
    const token = readCookie(req.headers.cookie, appConfig.sessionCookie);
    if (!token) return null;
    const p = verifyToken(token, appConfig.jwtSecret);
    if (!p) return null;
    const u = await this.prisma.user.findUnique({
      where: { id: p.sub },
      select: {
        id: true,
        username: true,
        role: true,
        active: true,
        tokenVersion: true,
      },
    });
    if (!u || !u.active || u.tokenVersion !== p.ver) return null;
    return {
      exp: p.exp,
      user: {
        id: u.id,
        username: u.username,
        role: u.role,
        tokenVersion: u.tokenVersion,
        permissions: await this.perms.forRole(u.role),
      },
    };
  }
}
