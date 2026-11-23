# `backend/src/app.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/app.controller.ts`](../../../../../backend/src/app.controller.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

ตัวรับคำขอที่หน้าแรกของ API (GET /api/v1) — มาจากแม่แบบตอนสร้างโปรเจกต์ ตอบ "Hello World!" ใช้ทดสอบว่าเซิร์ฟเวอร์เปิดอยู่

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Controller, Get } from '@nestjs/common';
```

ดึงป้าย @Controller และ @Get

**บรรทัด 16**

```ts
import { AppService } from './app.service.ts';
```

ดึง service ที่ให้ข้อความ

**บรรทัด 18**

```ts
@Controller()
```

ป้าย @Controller ไม่ระบุที่อยู่ = รับคำขอที่ราก (/api/v1)

**บรรทัด 19**

```ts
export class AppController {
```

ประกาศ class AppController

**บรรทัด 20**

```ts
  constructor(private readonly appService: AppService) {}
```

ขอใช้ AppService (NestJS ส่งมาให้เอง)

**บรรทัด 22**

```ts
  @Get()
```

ป้าย @Get = รับคำขอชนิดดูข้อมูล (GET)

**บรรทัด 23–25**

```ts
  getHello(): string {
    return this.appService.getHello();
  }
```

ฟังก์ชัน getHello: ถาม service แล้วส่งข้อความกลับ

**บรรทัด 26**

```ts
}
```

ปิด class
