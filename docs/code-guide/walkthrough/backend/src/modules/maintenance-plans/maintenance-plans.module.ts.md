# `backend/src/modules/maintenance-plans/maintenance-plans.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/maintenance-plans/maintenance-plans.module.ts`](../../../../../../../backend/src/modules/maintenance-plans/maintenance-plans.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "แผนบำรุงรักษา" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { MaintenancePlansController } from './maintenance-plans.controller.ts';
```

ดึง MaintenancePlansController (ตัวรับคำขอ) มาใช้ — จากไฟล์ maintenance-plans.controller.ts

**บรรทัด 19**

```ts
import { MaintenancePlansService } from './maintenance-plans.service.ts';
```

ดึง MaintenancePlansService (ตัวทำงาน) มาใช้ — จากไฟล์ maintenance-plans.service.ts

**บรรทัด 20**

```ts
import { MaintenancePlansRepository } from './maintenance-plans.repository.ts';
```

ดึง MaintenancePlansRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ maintenance-plans.repository.ts

**บรรทัด 22–26**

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

**บรรทัด 27**

```ts
export class MaintenancePlansModule {}
```

ประกาศ class MaintenancePlansModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
