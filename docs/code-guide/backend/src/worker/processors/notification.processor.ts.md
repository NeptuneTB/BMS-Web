# `backend/src/worker/processors/notification.processor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/worker/processors/`](README.md) · ไฟล์จริง: [`backend/src/worker/processors/notification.processor.ts`](../../../../../../backend/src/worker/processors/notification.processor.ts)

## ไฟล์นี้ทำอะไร

งานเบื้องหลัง: สร้างแจ้งเตือนในกระดิ่ง (ก่อน/ถึง/เลยกำหนด และผลตรวจไม่ผ่าน) — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](../worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
/** ส่งแจ้งเตือนก่อน/ถึง/เกินกำหนด — queue: QUEUES.notifications */
```

คอมเมนต์ และชื่อคิวที่รับงาน

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class NotificationProcessor {
```

ประกาศ class

**บรรทัด 6–9**

```ts
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }
```

process — รับงานจากคิว (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
  /** ตรวจใน DB ว่าเคยส่งแล้วหรือยัง */
  async alreadySent(idempotencyKey: string) {
    // TODO
  }
```

alreadySent — ตรวจในฐานข้อมูลว่าเคยแจ้งเรื่องนี้แล้วหรือยัง (กันแจ้งซ้ำ) (ยังไม่ได้ทำ)

**บรรทัด 15**

```ts
}
```

ปิด class
