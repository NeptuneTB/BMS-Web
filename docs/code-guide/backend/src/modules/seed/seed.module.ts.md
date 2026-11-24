# `backend/src/modules/seed/seed.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/seed/`](README.md) · ไฟล์จริง: [`backend/src/modules/seed/seed.module.ts`](../../../../../../backend/src/modules/seed/seed.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "ข้อมูลตั้งต้น" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/seed/seed.controller.ts`](seed.controller.ts.md)
- [`backend/src/modules/seed/seed.service.ts`](seed.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 2**

```ts
import { SeedController } from './seed.controller.ts';
```

ดึง SeedController (ตัวรับคำขอ) มาใช้ — จากไฟล์ seed.controller.ts

**บรรทัด 3**

```ts
import { SeedService } from './seed.service.ts';
```

ดึง SeedService (ตัวทำงาน) มาใช้ — จากไฟล์ seed.service.ts

**บรรทัด 5–9**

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

**บรรทัด 10**

```ts
export class SeedModule {}
```

ประกาศ class SeedModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
