/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   จุดเริ่มต้นของ Worker (โปรแกรมทำงานเบื้องหลัง แยกจาก API) —
 *   ใช้สร้างรอบตรวจตามแผนและส่งแจ้งเตือนโดยไม่ต้องรอคนกด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - worker/worker.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker/worker.module.ts';

/** Entry point ของ Background Worker (รันแยก process จาก API) */
async function bootstrap() {
  const app = await NestFactory.createApplicationContext(WorkerModule);
  app.enableShutdownHooks();
}
await bootstrap();
