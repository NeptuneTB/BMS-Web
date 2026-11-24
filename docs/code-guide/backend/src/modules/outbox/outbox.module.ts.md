# `backend/src/modules/outbox/outbox.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/outbox/`](README.md) · ไฟล์จริง: [`backend/src/modules/outbox/outbox.module.ts`](../../../../../../backend/src/modules/outbox/outbox.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "คิวงานเบื้องหลัง (Outbox)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/outbox/outbox.service.ts`](outbox.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 2**

```ts
import { OutboxService } from './outbox.service.ts';
```

ดึง OutboxService (ตัวทำงาน) มาใช้ — จากไฟล์ outbox.service.ts

**บรรทัด 4–7**

```ts
@Module({
  providers: [OutboxService],
  exports: [OutboxService],
})
```

ป้าย @Module — ประกอบโมดูล:
- providers = ตัวทำงานที่โมดูลนี้สร้าง: OutboxService
- exports = ให้โมดูลอื่นยืมใช้ได้: OutboxService

**บรรทัด 8**

```ts
export class OutboxModule {}
```

ประกาศ class OutboxModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
