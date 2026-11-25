import type { Role } from '../enums/role.enum.ts';
import type { Permission } from '../permissions/permissions.ts';

/** ผู้ใช้ที่ส่งคำขอ (AuthGuard ใส่ไว้ที่ request.user) */
export interface AuthUser {
  id: string;
  username: string;
  role: Role;
  tokenVersion: number;
  /** สิทธิ์ของบทบาท ณ ตอนนี้ (ตาราง role_permissions) */
  permissions: Permission[];
}

/** ผู้ใช้มีสิทธิ์นี้ */
export const can = (u: AuthUser | null | undefined, p: Permission) =>
  !!u && u.permissions.includes(p);
