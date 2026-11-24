# `backend/src/modules/seed/seed.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/seed/`](README.md) · ไฟล์จริง: [`backend/src/modules/seed/seed.controller.ts`](../../../../../../backend/src/modules/seed/seed.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลตั้งต้น" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/seed/seed.service.ts`](seed.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/seed/seed.module.ts`](seed.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Post

**บรรทัด 2**

```ts
import { SeedService } from './seed.service.ts';
```

ดึง SeedService (ตัวทำงาน) มาใช้ — จากไฟล์ seed.service.ts

**บรรทัด 4**

```ts
/** Reset demo data */
```

คอมเมนต์: Reset demo data

**บรรทัด 5**

```ts
@Controller('seed')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/seed

**บรรทัด 6**

```ts
export class SeedController {
```

เริ่มประกาศ class SeedController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 7**

```ts
  constructor(private readonly service: SeedService) {}
```

ขอใช้ SeedService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 9**

```ts
  /** Reset demo data */
```

คอมเมนต์: Reset demo data

**บรรทัด 10**

```ts
  @Post('reset')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/seed/reset

**บรรทัด 11–13**

```ts
  resetDemo() {
    // TODO
  }
```

ฟังก์ชัน resetDemo
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 14**

```ts
}
```

ปิด class / รูปร่างข้อมูล
