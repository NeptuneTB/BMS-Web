# `backend/src/modules/equipment-catalog/equipment-catalog.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment-catalog/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment-catalog/equipment-catalog.module.ts`](../../../../../../backend/src/modules/equipment-catalog/equipment-catalog.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/equipment-catalog/equipment-catalog.controller.ts`](equipment-catalog.controller.ts.md)
- [`backend/src/modules/equipment-catalog/equipment-catalog.repository.ts`](equipment-catalog.repository.ts.md)
- [`backend/src/modules/equipment-catalog/equipment-catalog.service.ts`](equipment-catalog.service.ts.md)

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
import { EquipmentCatalogController } from './equipment-catalog.controller.ts';
```

ดึง EquipmentCatalogController (ตัวรับคำขอ) มาใช้ — จากไฟล์ equipment-catalog.controller.ts

**บรรทัด 3**

```ts
import { EquipmentCatalogService } from './equipment-catalog.service.ts';
```

ดึง EquipmentCatalogService (ตัวทำงาน) มาใช้ — จากไฟล์ equipment-catalog.service.ts

**บรรทัด 4**

```ts
import { EquipmentCatalogRepository } from './equipment-catalog.repository.ts';
```

ดึง EquipmentCatalogRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ equipment-catalog.repository.ts

**บรรทัด 6–10**

```ts
@Module({
  controllers: [EquipmentCatalogController],
  providers: [EquipmentCatalogService, EquipmentCatalogRepository],
  exports: [EquipmentCatalogService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: EquipmentCatalogController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: EquipmentCatalogService, EquipmentCatalogRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: EquipmentCatalogService

**บรรทัด 11**

```ts
export class EquipmentCatalogModule {}
```

ประกาศ class EquipmentCatalogModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
