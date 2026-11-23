# `backend/src/modules/outbox/outbox.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/outbox/outbox.module.ts`](../../../../../../../backend/src/modules/outbox/outbox.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "คิวงานเบื้องหลัง (Outbox)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 17**

```ts
import { OutboxService } from './outbox.service.ts';
```

ดึง OutboxService (ตัวทำงาน) มาใช้ — จากไฟล์ outbox.service.ts

**บรรทัด 19–22**

```ts
@Module({
  providers: [OutboxService],
  exports: [OutboxService],
})
```

ป้าย @Module — ประกอบโมดูล:
- providers = ตัวทำงานที่โมดูลนี้สร้าง: OutboxService
- exports = ให้โมดูลอื่นยืมใช้ได้: OutboxService

**บรรทัด 23**

```ts
export class OutboxModule {}
```

ประกาศ class OutboxModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
