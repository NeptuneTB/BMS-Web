# `backend/src/worker/processors/notification.processor.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/worker/processors/notification.processor.ts`](../../../../../../../backend/src/worker/processors/notification.processor.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

งานเบื้องหลัง: สร้างแจ้งเตือนในกระดิ่ง (ก่อน/ถึง/เลยกำหนด และผลตรวจไม่ผ่าน) — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 13**

```ts
/** ส่งแจ้งเตือนก่อน/ถึง/เกินกำหนด — queue: QUEUES.notifications */
```

คอมเมนต์ และชื่อคิวที่รับงาน

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 15**

```ts
export class NotificationProcessor {
```

ประกาศ class

**บรรทัด 16–19**

```ts
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }
```

process — รับงานจากคิว (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** ตรวจใน DB ว่าเคยส่งแล้วหรือยัง */
  async alreadySent(idempotencyKey: string) {
    // TODO
  }
```

alreadySent — ตรวจในฐานข้อมูลว่าเคยแจ้งเรื่องนี้แล้วหรือยัง (กันแจ้งซ้ำ) (ยังไม่ได้ทำ)

**บรรทัด 25**

```ts
}
```

ปิด class
