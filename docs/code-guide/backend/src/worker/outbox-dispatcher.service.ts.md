# `backend/src/worker/outbox-dispatcher.service.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/worker/`](README.md) · ไฟล์จริง: [`backend/src/worker/outbox-dispatcher.service.ts`](../../../../../backend/src/worker/outbox-dispatcher.service.ts)

## ไฟล์นี้ทำอะไร

ตัวส่งงานจากกล่อง Outbox — เวลาระบบบันทึกข้อมูลที่ต้องมีงานตามมา (เช่น แจ้งเตือน) จะเขียน "ใบงาน" ลงตาราง outbox ในการบันทึกครั้งเดียวกัน
แล้วตัวนี้ค่อยหยิบใบงานไปใส่คิว — ทำให้งานไม่หายแม้ระบบล่มกลางทาง — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/worker.module.ts`](worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
/** อ่าน outbox_events ที่ยังไม่ส่ง -> ส่งเข้า BullMQ -> mark dispatched */
```

คอมเมนต์: ขั้นตอน อ่านใบงานที่ยังไม่ส่ง → ส่งเข้าคิว → ทำเครื่องหมายว่าส่งแล้ว

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class OutboxDispatcherService {
```

ประกาศ class

**บรรทัด 6–9**

```ts
  /** รอบการทำงาน 1 ครั้ง (เรียกตามช่วงเวลา) */
  async tick() {
    // TODO
  }
```

tick — ทำงาน 1 รอบ (ถูกเรียกเป็นระยะ) (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
  /** ส่ง event เข้าคิวที่ตรงชนิด */
  async dispatch(event: unknown) {
    // TODO
  }
```

dispatch — ส่งใบงาน 1 ใบเข้าคิวที่ตรงชนิด (ยังไม่ได้ทำ)

**บรรทัด 15**

```ts
}
```

ปิด class
