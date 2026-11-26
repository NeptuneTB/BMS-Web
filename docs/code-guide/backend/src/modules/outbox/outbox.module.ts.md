# `backend/src/modules/outbox/outbox.module.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/outbox/`](README.md) · ไฟล์จริง: [`backend/src/modules/outbox/outbox.module.ts`](../../../../../../backend/src/modules/outbox/outbox.module.ts) · 11 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูล Outbox (ใช้ได้ทุกโมดูล ทั้ง API และ Worker)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/outbox/outbox.service.ts`](outbox.service.ts.md) — `OutboxService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `OutboxModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 5](../../../../../../backend/src/modules/outbox/outbox.module.ts#L5)

```ts
export class OutboxModule {}
```

Outbox — ใช้ได้ทุกโมดูล (global) ทั้งใน API และ Worker
