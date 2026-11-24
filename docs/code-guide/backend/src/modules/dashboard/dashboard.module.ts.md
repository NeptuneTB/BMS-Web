# `backend/src/modules/dashboard/dashboard.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/dashboard/`](README.md) · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.module.ts`](../../../../../../backend/src/modules/dashboard/dashboard.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "หน้าสรุปตัวเลข (Dashboard)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/dashboard/dashboard.controller.ts`](dashboard.controller.ts.md)
- [`backend/src/modules/dashboard/dashboard.service.ts`](dashboard.service.ts.md)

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
import { DashboardController } from './dashboard.controller.ts';
```

ดึง DashboardController (ตัวรับคำขอ) มาใช้ — จากไฟล์ dashboard.controller.ts

**บรรทัด 3**

```ts
import { DashboardService } from './dashboard.service.ts';
```

ดึง DashboardService (ตัวทำงาน) มาใช้ — จากไฟล์ dashboard.service.ts

**บรรทัด 5–9**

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

**บรรทัด 10**

```ts
export class DashboardModule {}
```

ประกาศ class DashboardModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
