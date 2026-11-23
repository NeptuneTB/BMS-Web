# `backend/src/modules/attachments/attachments.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/attachments/attachments.module.ts`](../../../../../../../backend/src/modules/attachments/attachments.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "ไฟล์แนบ (รูป/เอกสาร)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 17**

```ts
import { AttachmentsController } from './attachments.controller.ts';
```

ดึง AttachmentsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ attachments.controller.ts

**บรรทัด 18**

```ts
import { AttachmentsService } from './attachments.service.ts';
```

ดึง AttachmentsService (ตัวทำงาน) มาใช้ — จากไฟล์ attachments.service.ts

**บรรทัด 20–24**

```ts
@Module({
  controllers: [AttachmentsController],
  providers: [AttachmentsService],
  exports: [AttachmentsService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: AttachmentsController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: AttachmentsService
- exports = ให้โมดูลอื่นยืมใช้ได้: AttachmentsService

**บรรทัด 25**

```ts
export class AttachmentsModule {}
```

ประกาศ class AttachmentsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
