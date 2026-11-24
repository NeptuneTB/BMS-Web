# `backend/src/modules/work-orders/work-orders.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/work-orders.module.ts`](../../../../../../backend/src/modules/work-orders/work-orders.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "งานซ่อม (Work Order)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/work-orders/work-orders.controller.ts`](work-orders.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.repository.ts`](work-orders.repository.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](work-orders.service.ts.md)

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
import { WorkOrdersController } from './work-orders.controller.ts';
```

ดึง WorkOrdersController (ตัวรับคำขอ) มาใช้ — จากไฟล์ work-orders.controller.ts

**บรรทัด 3**

```ts
import { WorkOrdersService } from './work-orders.service.ts';
```

ดึง WorkOrdersService (ตัวทำงาน) มาใช้ — จากไฟล์ work-orders.service.ts

**บรรทัด 4**

```ts
import { WorkOrdersRepository } from './work-orders.repository.ts';
```

ดึง WorkOrdersRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ work-orders.repository.ts

**บรรทัด 6–10**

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

**บรรทัด 11**

```ts
export class WorkOrdersModule {}
```

ประกาศ class WorkOrdersModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
