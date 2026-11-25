import { Injectable } from '@nestjs/common';
import type { Role } from '../../common/enums/role.enum.ts';
import {
  ALL_PERMISSIONS,
  ALL_ROLES,
  defaultPermissions,
  isPermission,
  type Permission,
} from '../../common/permissions/permissions.ts';
import { PrismaService } from '../../database/prisma.service.ts';

/** อ่านแล้วเก็บไว้กี่มิลลิวินาที (API หลายตัว: เปลี่ยนสิทธิ์แล้วตัวอื่นเห็นภายในเวลานี้) */
const CACHE_MS = 30_000;

/** สิทธิ์ของแต่ละบทบาทจากตาราง role_permissions (มี cache) */
@Injectable()
export class PermissionsService {
  private cache?: { at: number; map: Map<Role, Permission[]> };

  constructor(private readonly prisma: PrismaService) {}

  /** สิทธิ์ทั้งหมดของบทบาท */
  async forRole(role: Role): Promise<Permission[]> {
    return (await this.matrix()).get(role) ?? [];
  }

  /** บทบาท -> สิทธิ์ (ทุกบทบาท) */
  async matrix(): Promise<Map<Role, Permission[]>> {
    if (this.cache && Date.now() - this.cache.at < CACHE_MS)
      return this.cache.map;
    const rows = await this.prisma.rolePermission.findMany();
    const map = new Map<Role, Permission[]>(ALL_ROLES.map((r) => [r, []]));
    for (const r of rows)
      if (isPermission(r.permission)) map.get(r.role)!.push(r.permission);
    // เรียงตามลำดับในรายการกลาง
    for (const [r, list] of map)
      map.set(
        r,
        ALL_PERMISSIONS.filter((p) => list.includes(p)),
      );
    // ตารางว่าง (ยังไม่ได้ migrate ข้อมูล) → ใช้ค่าตั้งต้น
    if (!rows.length)
      for (const r of ALL_ROLES) map.set(r, defaultPermissions(r));
    this.cache = { at: Date.now(), map };
    return map;
  }

  /** ล้าง cache หลังแก้สิทธิ์ */
  invalidate() {
    this.cache = undefined;
  }
}
