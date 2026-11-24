# `backend/src/modules/health/health.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/health/`](README.md) · ไฟล์จริง: [`backend/src/modules/health/health.controller.ts`](../../../../../../backend/src/modules/health/health.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "การตรวจสุขภาพระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/health/health.service.ts`](health.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/health/health.module.ts`](health.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Get } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get

**บรรทัด 2**

```ts
import { HealthService } from './health.service.ts';
```

ดึง HealthService (ตัวทำงาน) มาใช้ — จากไฟล์ health.service.ts

**บรรทัด 4**

```ts
/** Health check (API / DB / Redis / Storage) — /health */
```

คอมเมนต์: Health check (API / DB / Redis / Storage) — /health

**บรรทัด 5**

```ts
@Controller('health')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/health

**บรรทัด 6**

```ts
export class HealthController {
```

เริ่มประกาศ class HealthController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 7**

```ts
  constructor(private readonly service: HealthService) {}
```

ขอใช้ HealthService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 9**

```ts
  /** สถานะระบบ */
```

คอมเมนต์: สถานะระบบ

**บรรทัด 10**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/health

**บรรทัด 11–13**

```ts
  check() {
    // TODO
  }
```

ฟังก์ชัน check
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 14**

```ts
}
```

ปิด class / รูปร่างข้อมูล
