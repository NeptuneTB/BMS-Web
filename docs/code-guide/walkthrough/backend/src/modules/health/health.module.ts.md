# `backend/src/modules/health/health.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/health/health.module.ts`](../../../../../../../backend/src/modules/health/health.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "การตรวจสุขภาพระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 17**

```ts
import { HealthController } from './health.controller.ts';
```

ดึง HealthController (ตัวรับคำขอ) มาใช้ — จากไฟล์ health.controller.ts

**บรรทัด 18**

```ts
import { HealthService } from './health.service.ts';
```

ดึง HealthService (ตัวทำงาน) มาใช้ — จากไฟล์ health.service.ts

**บรรทัด 20–24**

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

**บรรทัด 25**

```ts
export class HealthModule {}
```

ประกาศ class HealthModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
