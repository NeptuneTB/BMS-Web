/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ค่าตั้งทั่วไปของ API: พอร์ต (3000) คำนำหน้า URL (/api/v1) เว็บที่อนุญาตให้เรียก (CORS) โซนเวลา
 *   รหัสลับและอายุของ token ล็อกอิน ขนาดไฟล์อัปโหลดสูงสุด และที่อยู่ฐานข้อมูล
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - config/index.ts
 *   - main.ts
 * ── จบคู่มือไฟล์ ──
 */
/** ค่าตั้งระบบทั้งหมด อ่านจาก .env (ดู .env.example) */
export const appConfig = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  apiPrefix: process.env.API_PREFIX ?? 'api/v1',
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','),
  timezone: process.env.APP_TIMEZONE ?? 'Asia/Bangkok',
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 20),
  databaseUrl: process.env.DATABASE_URL ?? '',
};
