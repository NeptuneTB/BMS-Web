/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ป้ายติด endpoint ว่าบทบาทไหนเข้าได้ เช่น @Roles(Role.Admin) — roles.guard อ่านป้ายนี้
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - common/enums/role.enum.ts
 * ── จบคู่มือไฟล์ ──
 */
import { SetMetadata } from '@nestjs/common';
import type { Role } from '../enums/role.enum.ts';

export const ROLES_KEY = 'roles';
/** กำหนดบทบาทที่เข้า endpoint ได้ เช่น @Roles(Role.Admin) */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
