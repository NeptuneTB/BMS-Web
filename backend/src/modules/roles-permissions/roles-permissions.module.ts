/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบร่างโมดูล "บทบาทและสิทธิ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service
 *   (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/roles-permissions/roles-permissions.controller.ts
 *   - modules/roles-permissions/roles-permissions.repository.ts
 *   - modules/roles-permissions/roles-permissions.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { RolesPermissionsController } from './roles-permissions.controller.ts';
import { RolesPermissionsService } from './roles-permissions.service.ts';
import { RolesPermissionsRepository } from './roles-permissions.repository.ts';

@Module({
  controllers: [RolesPermissionsController],
  providers: [RolesPermissionsService, RolesPermissionsRepository],
  exports: [RolesPermissionsService],
})
export class RolesPermissionsModule {}
