# `backend/src/modules/equipment/equipment.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/equipment.module.ts`](../../../../../../backend/src/modules/equipment/equipment.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "อุปกรณ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/equipment/equipment.controller.ts`](equipment.controller.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](equipment.service.ts.md)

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
import { EquipmentController } from './equipment.controller.ts';
```

ดึง EquipmentController (ตัวรับคำขอ) มาใช้ — จากไฟล์ equipment.controller.ts

**บรรทัด 3**

```ts
import { EquipmentService } from './equipment.service.ts';
```

ดึง EquipmentService (ตัวทำงาน) มาใช้ — จากไฟล์ equipment.service.ts

**บรรทัด 5–9**

```ts
@Module({
  controllers: [EquipmentController],
  providers: [EquipmentService],
  exports: [EquipmentService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: EquipmentController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: EquipmentService
- exports = ให้โมดูลอื่นยืมใช้ได้: EquipmentService

**บรรทัด 10**

```ts
export class EquipmentModule {}
```

ประกาศ class EquipmentModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
