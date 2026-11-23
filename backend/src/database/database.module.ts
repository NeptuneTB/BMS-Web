/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ประกอบโมดูลฐานข้อมูล เพื่อให้ทุกโมดูลหยิบ PrismaService ไปใช้ได้
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - database/prisma.service.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app.module.ts
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.ts';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class DatabaseModule {}
