/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตั้งค่า Prisma (เครื่องมือคุยกับฐานข้อมูล): บอกว่า schema อยู่ไหน และต่อฐานข้อมูลที่ที่อยู่ใด
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { defineConfig, env } from 'prisma/config';

// Prisma 7 ไม่โหลด .env เอง: โหลดจาก .env ถ้ามี (CI/production ส่ง env มาตรง ๆ)
try {
  process.loadEnvFile('.env');
} catch {
  // ไม่มีไฟล์ .env
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'node --experimental-strip-types prisma/seed.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
