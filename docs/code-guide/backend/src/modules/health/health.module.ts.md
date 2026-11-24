# `backend/src/modules/health/health.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/health/`](README.md) · ไฟล์จริง: [`backend/src/modules/health/health.module.ts`](../../../../../../backend/src/modules/health/health.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "การตรวจสุขภาพระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/health/health.controller.ts`](health.controller.ts.md)
- [`backend/src/modules/health/health.service.ts`](health.service.ts.md)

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
import { HealthController } from './health.controller.ts';
```

ดึง HealthController (ตัวรับคำขอ) มาใช้ — จากไฟล์ health.controller.ts

**บรรทัด 3**

```ts
import { HealthService } from './health.service.ts';
```

ดึง HealthService (ตัวทำงาน) มาใช้ — จากไฟล์ health.service.ts

**บรรทัด 5–9**

```ts
@Module({
  controllers: [HealthController],
  providers: [HealthService],
  exports: [HealthService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: HealthController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: HealthService
- exports = ให้โมดูลอื่นยืมใช้ได้: HealthService

**บรรทัด 10**

```ts
export class HealthModule {}
```

ประกาศ class HealthModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
