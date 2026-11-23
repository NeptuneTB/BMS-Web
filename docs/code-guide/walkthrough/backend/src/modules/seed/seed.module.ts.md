# `backend/src/modules/seed/seed.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/seed/seed.module.ts`](../../../../../../../backend/src/modules/seed/seed.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "ข้อมูลตั้งต้น" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 17**

```ts
import { SeedController } from './seed.controller.ts';
```

ดึง SeedController (ตัวรับคำขอ) มาใช้ — จากไฟล์ seed.controller.ts

**บรรทัด 18**

```ts
import { SeedService } from './seed.service.ts';
```

ดึง SeedService (ตัวทำงาน) มาใช้ — จากไฟล์ seed.service.ts

**บรรทัด 20–24**

```ts
@Module({
  controllers: [SeedController],
  providers: [SeedService],
  exports: [SeedService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: SeedController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: SeedService
- exports = ให้โมดูลอื่นยืมใช้ได้: SeedService

**บรรทัด 25**

```ts
export class SeedModule {}
```

ประกาศ class SeedModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
