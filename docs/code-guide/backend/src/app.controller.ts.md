# `backend/src/app.controller.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/app.controller.ts`](../../../../backend/src/app.controller.ts)

## ไฟล์นี้ทำอะไร

ตัวรับคำขอที่หน้าแรกของ API (GET /api/v1) — มาจากแม่แบบตอนสร้างโปรเจกต์ ตอบ "Hello World!" ใช้ทดสอบว่าเซิร์ฟเวอร์เปิดอยู่

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/app.service.ts`](app.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.controller.spec.ts`](app.controller.spec.ts.md)
- [`backend/src/app.module.ts`](app.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Get } from '@nestjs/common';
```

ดึงป้าย @Controller และ @Get

**บรรทัด 2**

```ts
import { AppService } from './app.service.ts';
```

ดึง service ที่ให้ข้อความ

**บรรทัด 4**

```ts
@Controller()
```

ป้าย @Controller ไม่ระบุที่อยู่ = รับคำขอที่ราก (/api/v1)

**บรรทัด 5**

```ts
export class AppController {
```

ประกาศ class AppController

**บรรทัด 6**

```ts
  constructor(private readonly appService: AppService) {}
```

ขอใช้ AppService (NestJS ส่งมาให้เอง)

**บรรทัด 8**

```ts
  @Get()
```

ป้าย @Get = รับคำขอชนิดดูข้อมูล (GET)

**บรรทัด 9–11**

```ts
  getHello(): string {
    return this.appService.getHello();
  }
```

ฟังก์ชัน getHello: ถาม service แล้วส่งข้อความกลับ

**บรรทัด 12**

```ts
}
```

ปิด class
