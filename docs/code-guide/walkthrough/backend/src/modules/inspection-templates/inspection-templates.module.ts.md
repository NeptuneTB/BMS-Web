# `backend/src/modules/inspection-templates/inspection-templates.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-templates/inspection-templates.module.ts`](../../../../../../../backend/src/modules/inspection-templates/inspection-templates.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "แม่แบบ Checklist" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { InspectionTemplatesController } from './inspection-templates.controller.ts';
```

ดึง InspectionTemplatesController (ตัวรับคำขอ) มาใช้ — จากไฟล์ inspection-templates.controller.ts

**บรรทัด 19**

```ts
import { InspectionTemplatesService } from './inspection-templates.service.ts';
```

ดึง InspectionTemplatesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-templates.service.ts

**บรรทัด 20**

```ts
import { InspectionTemplatesRepository } from './inspection-templates.repository.ts';
```

ดึง InspectionTemplatesRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ inspection-templates.repository.ts

**บรรทัด 22–26**

```ts
@Module({
  controllers: [InspectionTemplatesController],
  providers: [InspectionTemplatesService, InspectionTemplatesRepository],
  exports: [InspectionTemplatesService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: InspectionTemplatesController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: InspectionTemplatesService, InspectionTemplatesRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: InspectionTemplatesService

**บรรทัด 27**

```ts
export class InspectionTemplatesModule {}
```

ประกาศ class InspectionTemplatesModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
