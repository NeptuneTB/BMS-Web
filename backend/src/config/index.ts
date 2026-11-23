/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รวมค่าตั้งทุกหมวดไว้ที่เดียว (app / redis / storage) ให้ไฟล์อื่น import ง่าย
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/app.config.ts
 *   - config/redis.config.ts
 *   - config/storage.config.ts
 * ── จบคู่มือไฟล์ ──
 */
export { appConfig } from './app.config.ts';
export { redisConfig } from './redis.config.ts';
export { storageConfig } from './storage.config.ts';
