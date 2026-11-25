import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import type { NextFunction, Request, Response } from 'express';
import { AppModule, ObserveInstrument } from './app.module.ts';
import { appConfig, assertSafeConfig } from './config/app.config.ts';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.ts';
import { setupSwagger } from './config/swagger.ts';

async function bootstrap() {
  assertSafeConfig();
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });
  // อยู่หลัง Nginx: ใช้ IP จริงของผู้ใช้จาก X-Forwarded-For (นับครั้งล็อกอินผิดต่อ IP)
  app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS ?? 1));
  app.disable('x-powered-by');
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Cache-Control', 'no-store');
    next();
  });
  app.useBodyParser('json', { limit: '2mb' });
  app.setGlobalPrefix(appConfig.apiPrefix);
  app.enableCors({ origin: appConfig.corsOrigin, credentials: true });
  // ตรวจข้อมูลที่ส่งมาตาม DTO: ตัดช่องที่ไม่รู้จักทิ้ง และแปลงชนิดข้อมูล
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new HttpExceptionFilter());
  app.enableShutdownHooks();
  setupSwagger(app);
  await app.listen(appConfig.port);
}
await bootstrap();
