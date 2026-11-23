# `backend/src/modules/dashboard/dashboard.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.module.ts`](../../../../../../../backend/src/modules/dashboard/dashboard.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "หน้าสรุปตัวเลข (Dashboard)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 17**

```ts
import { DashboardController } from './dashboard.controller.ts';
```

ดึง DashboardController (ตัวรับคำขอ) มาใช้ — จากไฟล์ dashboard.controller.ts

**บรรทัด 18**

```ts
import { DashboardService } from './dashboard.service.ts';
```

ดึง DashboardService (ตัวทำงาน) มาใช้ — จากไฟล์ dashboard.service.ts

**บรรทัด 20–24**

```ts
@Module({
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: DashboardController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: DashboardService
- exports = ให้โมดูลอื่นยืมใช้ได้: DashboardService

**บรรทัด 25**

```ts
export class DashboardModule {}
```

ประกาศ class DashboardModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
