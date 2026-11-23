/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   จุดเริ่มต้นของ API — สั่งเปิด NestJS server ที่พอร์ต 3000 ตั้งให้ทุก URL ขึ้นต้นด้วย /api/v1
 *   และติดตัวจัดการ error กลาง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - app.module.ts
 *   - common/filters/http-exception.filter.ts
 *   - config/app.config.ts
 * ── จบคู่มือไฟล์ ──
 */
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.ts';
import { appConfig } from './config/app.config.ts';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.ts';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.setGlobalPrefix(appConfig.apiPrefix);
  app.enableCors({ origin: appConfig.corsOrigin, credentials: true });
  app.useGlobalFilters(new HttpExceptionFilter());
  app.enableShutdownHooks();
  // TODO: Swagger/OpenAPI (@nestjs/swagger) ที่ /api/docs
  await app.listen(appConfig.port);
}
await bootstrap();
