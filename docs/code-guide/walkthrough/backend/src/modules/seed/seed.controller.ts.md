# `backend/src/modules/seed/seed.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/seed/seed.controller.ts`](../../../../../../../backend/src/modules/seed/seed.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "ข้อมูลตั้งต้น" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Controller, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Post

**บรรทัด 16**

```ts
import { SeedService } from './seed.service.ts';
```

ดึง SeedService (ตัวทำงาน) มาใช้ — จากไฟล์ seed.service.ts

**บรรทัด 18**

```ts
/** Reset demo data */
```

คอมเมนต์: Reset demo data

**บรรทัด 19**

```ts
@Controller('seed')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/seed

**บรรทัด 20**

```ts
export class SeedController {
```

เริ่มประกาศ class SeedController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 21**

```ts
  constructor(private readonly service: SeedService) {}
```

ขอใช้ SeedService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 23**

```ts
  /** Reset demo data */
```

คอมเมนต์: Reset demo data

**บรรทัด 24**

```ts
  @Post('reset')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/seed/reset

**บรรทัด 25–27**

```ts
  resetDemo() {
    // TODO
  }
```

ฟังก์ชัน resetDemo
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
}
```

ปิด class / รูปร่างข้อมูล
