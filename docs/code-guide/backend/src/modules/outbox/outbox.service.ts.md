# `backend/src/modules/outbox/outbox.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/outbox/`](README.md) · ไฟล์จริง: [`backend/src/modules/outbox/outbox.service.ts`](../../../../../../backend/src/modules/outbox/outbox.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "คิวงานเบื้องหลัง (Outbox)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/outbox/outbox.module.ts`](outbox.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** Outbox Pattern: เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ */
```

คอมเมนต์: Outbox Pattern: เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class OutboxService {
```

เริ่มประกาศ class OutboxService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** เขียน outbox_events ใน transaction เดียวกัน */
```

คอมเมนต์: เขียน outbox_events ใน transaction เดียวกัน

**บรรทัด 7–9**

```ts
  async enqueue(tx: unknown, type: string, payload: unknown, idempotencyKey: string) {
    // TODO
  }
```

ฟังก์ชัน enqueue รับ tx, ชนิด, payload, idempotencyKey (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** ดึง event ที่ยังไม่ส่ง (lock กันซ้ำ) */
```

คอมเมนต์: ดึง event ที่ยังไม่ส่ง (lock กันซ้ำ)

**บรรทัด 12–14**

```ts
  async fetchPending(limit: number) {
    // TODO
  }
```

ฟังก์ชัน fetchPending รับ limit (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** ทำเครื่องหมายว่าส่งเข้าคิวแล้ว */
```

คอมเมนต์: ทำเครื่องหมายว่าส่งเข้าคิวแล้ว

**บรรทัด 17–19**

```ts
  async markDispatched(eventId: string) {
    // TODO
  }
```

ฟังก์ชัน markDispatched รับ eventId (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** บันทึกความล้มเหลว + เพิ่ม retry count */
```

คอมเมนต์: บันทึกความล้มเหลว + เพิ่ม retry count

**บรรทัด 22–24**

```ts
  async markFailed(eventId: string, error: string) {
    // TODO
  }
```

ฟังก์ชัน markFailed รับ eventId, ข้อผิดพลาด (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 25**

```ts
}
```

ปิด class / รูปร่างข้อมูล
