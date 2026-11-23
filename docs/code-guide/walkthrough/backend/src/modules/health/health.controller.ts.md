# `backend/src/modules/health/health.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/health/health.controller.ts`](../../../../../../../backend/src/modules/health/health.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "การตรวจสุขภาพระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Controller, Get } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get

**บรรทัด 16**

```ts
import { HealthService } from './health.service.ts';
```

ดึง HealthService (ตัวทำงาน) มาใช้ — จากไฟล์ health.service.ts

**บรรทัด 18**

```ts
/** Health check (API / DB / Redis / Storage) — /health */
```

คอมเมนต์: Health check (API / DB / Redis / Storage) — /health

**บรรทัด 19**

```ts
@Controller('health')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/health

**บรรทัด 20**

```ts
export class HealthController {
```

เริ่มประกาศ class HealthController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 21**

```ts
  constructor(private readonly service: HealthService) {}
```

ขอใช้ HealthService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 23**

```ts
  /** สถานะระบบ */
```

คอมเมนต์: สถานะระบบ

**บรรทัด 24**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/health

**บรรทัด 25–27**

```ts
  check() {
    // TODO
  }
```

ฟังก์ชัน check
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
}
```

ปิด class / รูปร่างข้อมูล
