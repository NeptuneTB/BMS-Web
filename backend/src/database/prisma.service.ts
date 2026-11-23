/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวเชื่อมต่อฐานข้อมูล PostgreSQL กลาง — ทุก repository จะอ่าน/เขียนฐานข้อมูลผ่านตัวนี้
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - database/database.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** Prisma Client (เชื่อม PostgreSQL) — ติดตั้ง @prisma/client แล้วค่อย extends PrismaClient */
@Injectable()
export class PrismaService {
  /** เชื่อมต่อฐานข้อมูลตอนเริ่ม */
  async onModuleInit() {
    // TODO
  }

  /** ปิดการเชื่อมต่อ */
  async onModuleDestroy() {
    // TODO
  }

  /** ทำหลายตารางใน transaction เดียว */
  async transaction(fn: (tx: unknown) => Promise<unknown>) {
    // TODO
  }
}
