# `backend/src/modules/inspection-templates/inspection-templates.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-templates/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-templates/inspection-templates.module.ts`](../../../../../../backend/src/modules/inspection-templates/inspection-templates.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "แม่แบบ Checklist" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-templates/inspection-templates.controller.ts`](inspection-templates.controller.ts.md)
- [`backend/src/modules/inspection-templates/inspection-templates.repository.ts`](inspection-templates.repository.ts.md)
- [`backend/src/modules/inspection-templates/inspection-templates.service.ts`](inspection-templates.service.ts.md)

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
import { InspectionTemplatesController } from './inspection-templates.controller.ts';
```

ดึง InspectionTemplatesController (ตัวรับคำขอ) มาใช้ — จากไฟล์ inspection-templates.controller.ts

**บรรทัด 3**

```ts
import { InspectionTemplatesService } from './inspection-templates.service.ts';
```

ดึง InspectionTemplatesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-templates.service.ts

**บรรทัด 4**

```ts
import { InspectionTemplatesRepository } from './inspection-templates.repository.ts';
```

ดึง InspectionTemplatesRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ inspection-templates.repository.ts

**บรรทัด 6–10**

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

**บรรทัด 11**

```ts
export class InspectionTemplatesModule {}
```

ประกาศ class InspectionTemplatesModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
