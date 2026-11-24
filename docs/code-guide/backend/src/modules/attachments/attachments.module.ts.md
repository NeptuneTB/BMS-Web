# `backend/src/modules/attachments/attachments.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/attachments.module.ts`](../../../../../../backend/src/modules/attachments/attachments.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "ไฟล์แนบ (รูป/เอกสาร)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/attachments/attachments.controller.ts`](attachments.controller.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](attachments.service.ts.md)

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
import { AttachmentsController } from './attachments.controller.ts';
```

ดึง AttachmentsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ attachments.controller.ts

**บรรทัด 3**

```ts
import { AttachmentsService } from './attachments.service.ts';
```

ดึง AttachmentsService (ตัวทำงาน) มาใช้ — จากไฟล์ attachments.service.ts

**บรรทัด 5–9**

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

**บรรทัด 10**

```ts
export class AttachmentsModule {}
```

ประกาศ class AttachmentsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
