# `backend/src/main.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/main.ts`](../../../../backend/src/main.ts)

## ไฟล์นี้ทำอะไร

จุดเริ่มต้นของ API — สั่ง npm run dev:api แล้วไฟล์นี้ทำงานก่อน: สร้างแอป NestJS แล้วเปิดรอคำขอที่พอร์ต 3000

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/app.module.ts`](app.module.ts.md)
- [`backend/src/common/filters/http-exception.filter.ts`](common/filters/http-exception.filter.ts.md)
- [`backend/src/config/app.config.ts`](config/app.config.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { NestFactory } from '@nestjs/core';
```

ดึง NestFactory — ตัวสร้างแอป NestJS

**บรรทัด 2**

```ts
import { AppModule, ObserveInstrument } from './app.module.ts';
```

ดึงทะเบียนโมดูลทั้งหมด และตัววัดผลการทำงาน (Observe)

**บรรทัด 3**

```ts
import { appConfig } from './config/app.config.ts';
```

ดึงค่าตั้งของ API

**บรรทัด 4**

```ts
import { HttpExceptionFilter } from './common/filters/http-exception.filter.ts';
```

ดึงตัวจัดรูปแบบข้อผิดพลาดกลาง

**บรรทัด 6**

```ts
async function bootstrap() {
```

ฟังก์ชัน bootstrap — "บูต" ระบบ

**บรรทัด 7–9**

```ts
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
```

สร้างแอปจากทะเบียนโมดูล พร้อมเปิดตัววัดผลการทำงาน

**บรรทัด 10**

```ts
  app.setGlobalPrefix(appConfig.apiPrefix);
```

ให้ทุก URL ขึ้นต้นด้วย /api/v1 (เช่น /api/v1/users)

**บรรทัด 11**

```ts
  app.enableCors({ origin: appConfig.corsOrigin, credentials: true });
```

อนุญาตให้หน้าเว็บที่อยู่ต่างพอร์ต (localhost:5173) เรียก API ได้ (CORS) และส่ง cookie มาด้วยได้

**บรรทัด 12**

```ts
  app.useGlobalFilters(new HttpExceptionFilter());
```

ใช้ตัวจัดรูปแบบข้อผิดพลาดกลางกับทุกคำขอ

**บรรทัด 13**

```ts
  app.enableShutdownHooks();
```

เมื่อถูกสั่งปิด ให้ปิดการเชื่อมต่อต่าง ๆ อย่างเรียบร้อยก่อน

**บรรทัด 14**

```ts
  // TODO: Swagger/OpenAPI (@nestjs/swagger) ที่ /api/docs
```

ป้ายยังไม่ได้ทำ: หน้าเอกสาร API อัตโนมัติ (Swagger) ที่ /api/docs

**บรรทัด 15**

```ts
  await app.listen(appConfig.port);
```

เปิดรอคำขอที่พอร์ตตามค่าตั้ง (3000)

**บรรทัด 16**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 17**

```ts
await bootstrap();
```

เรียก bootstrap ให้เริ่มทำงาน
