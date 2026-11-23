# `backend/src/modules/equipment-catalog/equipment-catalog.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment-catalog/equipment-catalog.module.ts`](../../../../../../../backend/src/modules/equipment-catalog/equipment-catalog.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "ข้อมูลอ้างอิงของอุปกรณ์ (หมวด / ชนิด / รุ่น)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { EquipmentCatalogController } from './equipment-catalog.controller.ts';
```

ดึง EquipmentCatalogController (ตัวรับคำขอ) มาใช้ — จากไฟล์ equipment-catalog.controller.ts

**บรรทัด 19**

```ts
import { EquipmentCatalogService } from './equipment-catalog.service.ts';
```

ดึง EquipmentCatalogService (ตัวทำงาน) มาใช้ — จากไฟล์ equipment-catalog.service.ts

**บรรทัด 20**

```ts
import { EquipmentCatalogRepository } from './equipment-catalog.repository.ts';
```

ดึง EquipmentCatalogRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ equipment-catalog.repository.ts

**บรรทัด 22–26**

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

**บรรทัด 27**

```ts
export class EquipmentCatalogModule {}
```

ประกาศ class EquipmentCatalogModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
