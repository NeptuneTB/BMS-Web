# `backend/src/modules/maintenance-plans/maintenance-plans.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/maintenance-plans/`](README.md) · ไฟล์จริง: [`backend/src/modules/maintenance-plans/maintenance-plans.module.ts`](../../../../../../backend/src/modules/maintenance-plans/maintenance-plans.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "แผนบำรุงรักษา" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/maintenance-plans/maintenance-plans.controller.ts`](maintenance-plans.controller.ts.md)
- [`backend/src/modules/maintenance-plans/maintenance-plans.repository.ts`](maintenance-plans.repository.ts.md)
- [`backend/src/modules/maintenance-plans/maintenance-plans.service.ts`](maintenance-plans.service.ts.md)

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
import { MaintenancePlansController } from './maintenance-plans.controller.ts';
```

ดึง MaintenancePlansController (ตัวรับคำขอ) มาใช้ — จากไฟล์ maintenance-plans.controller.ts

**บรรทัด 3**

```ts
import { MaintenancePlansService } from './maintenance-plans.service.ts';
```

ดึง MaintenancePlansService (ตัวทำงาน) มาใช้ — จากไฟล์ maintenance-plans.service.ts

**บรรทัด 4**

```ts
import { MaintenancePlansRepository } from './maintenance-plans.repository.ts';
```

ดึง MaintenancePlansRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ maintenance-plans.repository.ts

**บรรทัด 6–10**

```ts
@Module({
  controllers: [MaintenancePlansController],
  providers: [MaintenancePlansService, MaintenancePlansRepository],
  exports: [MaintenancePlansService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: MaintenancePlansController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: MaintenancePlansService, MaintenancePlansRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: MaintenancePlansService

**บรรทัด 11**

```ts
export class MaintenancePlansModule {}
```

ประกาศ class MaintenancePlansModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
