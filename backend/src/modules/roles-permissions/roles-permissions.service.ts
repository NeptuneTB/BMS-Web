import { BadRequestException, Injectable } from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import type { Role } from '../../common/enums/role.enum.ts';
import {
  ALL_PERMISSIONS,
  ALL_ROLES,
  isLocked,
  isPermission,
  PERMISSIONS,
  type Permission,
} from '../../common/permissions/permissions.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { PermissionsService } from './permissions.service.ts';

/** หน้า Settings > สิทธิ์ตามบทบาท */
@Injectable()
export class RolesPermissionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly perms: PermissionsService,
    private readonly audit: AuditLogsService,
  ) {}

  /** รายการสิทธิ์ทั้งหมด + สิทธิ์ปัจจุบันของแต่ละบทบาท */
  async get() {
    const matrix = await this.perms.matrix();
    return {
      permissions: ALL_PERMISSIONS.map((key) => ({
        key,
        label: PERMISSIONS[key].label,
        group: PERMISSIONS[key].group,
        locked: isLocked(key),
        defaults: PERMISSIONS[key].defaults,
      })),
      roles: ALL_ROLES.map((role) => ({
        role,
        permissions: matrix.get(role) ?? [],
      })),
    };
  }

  /** ตั้งสิทธิ์ของบทบาท (แทนที่ทั้งชุด) — สิทธิ์ที่ล็อกไว้คงค่าเดิมเสมอ */
  async setRole(role: Role, requested: string[], actor: AuthUser) {
    if (!ALL_ROLES.includes(role))
      throw new BadRequestException('บทบาทไม่ถูกต้อง');
    const unknown = requested.filter((p) => !isPermission(p));
    if (unknown.length)
      throw new BadRequestException(`ไม่รู้จักสิทธิ์: ${unknown.join(', ')}`);
    const before = await this.perms.forRole(role);
    const want = new Set(requested as Permission[]);
    for (const p of ALL_PERMISSIONS.filter(isLocked)) {
      // สิทธิ์ที่ล็อก: ใช้ค่าตั้งต้นเสมอ (กันล็อกตัวเองออกจากหน้านี้)
      if ((PERMISSIONS[p].defaults as readonly Role[]).includes(role))
        want.add(p);
      else want.delete(p);
    }
    const next = ALL_PERMISSIONS.filter((p) => want.has(p));
    await this.prisma.$transaction([
      this.prisma.rolePermission.deleteMany({ where: { role } }),
      this.prisma.rolePermission.createMany({
        data: next.map((permission) => ({ role, permission })),
      }),
    ]);
    this.perms.invalidate();
    await this.audit.record({
      actor: actor.username,
      action: 'roles.update',
      entityType: 'role',
      entityId: role,
      detail: {
        added: next.filter((p) => !before.includes(p)),
        removed: before.filter((p) => !next.includes(p)),
      },
    });
    return { role, permissions: next };
  }
}
