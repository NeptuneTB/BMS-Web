import type { Role } from '../enums/role.enum.ts';

/** ผู้ใช้ที่ส่งคำขอ (AuthGuard ใส่ไว้ที่ request.user) */
export interface AuthUser {
  id: string;
  username: string;
  role: Role;
  tokenVersion: number;
}

export const isAdminRole = (r: Role | undefined) =>
  r === 'SUPER_ADMIN' || r === 'ADMIN';
