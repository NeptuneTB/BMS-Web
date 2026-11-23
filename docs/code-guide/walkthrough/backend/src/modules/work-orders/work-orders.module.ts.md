# `backend/src/modules/work-orders/work-orders.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/work-orders/work-orders.module.ts`](../../../../../../../backend/src/modules/work-orders/work-orders.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "งานซ่อม (Work Order)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { WorkOrdersController } from './work-orders.controller.ts';
```

ดึง WorkOrdersController (ตัวรับคำขอ) มาใช้ — จากไฟล์ work-orders.controller.ts

**บรรทัด 19**

```ts
import { WorkOrdersService } from './work-orders.service.ts';
```

ดึง WorkOrdersService (ตัวทำงาน) มาใช้ — จากไฟล์ work-orders.service.ts

**บรรทัด 20**

```ts
import { WorkOrdersRepository } from './work-orders.repository.ts';
```

ดึง WorkOrdersRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ work-orders.repository.ts

**บรรทัด 22–26**

```ts
@Module({
  controllers: [WorkOrdersController],
  providers: [WorkOrdersService, WorkOrdersRepository],
  exports: [WorkOrdersService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: WorkOrdersController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: WorkOrdersService, WorkOrdersRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: WorkOrdersService

**บรรทัด 27**

```ts
export class WorkOrdersModule {}
```

ประกาศ class WorkOrdersModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
