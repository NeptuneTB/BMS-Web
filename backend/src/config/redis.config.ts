/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ค่าตั้งการเชื่อม Redis (ที่พักคิวงานเบื้องหลังของ Worker)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - config/index.ts
 * ── จบคู่มือไฟล์ ──
 */
/** การเชื่อมต่อ Redis (BullMQ) */
export const redisConfig = {
  host: process.env.REDIS_HOST ?? '127.0.0.1',
  port: Number(process.env.REDIS_PORT ?? 6379),
  password: process.env.REDIS_PASSWORD || undefined,
};
