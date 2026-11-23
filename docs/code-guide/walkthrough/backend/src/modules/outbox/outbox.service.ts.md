# `backend/src/modules/outbox/outbox.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/outbox/outbox.service.ts`](../../../../../../../backend/src/modules/outbox/outbox.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานหลักของ "คิวงานเบื้องหลัง (Outbox)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 14**

```ts
/** Outbox Pattern: เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ */
```

คอมเมนต์: Outbox Pattern: เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ

**บรรทัด 15**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 16**

```ts
export class OutboxService {
```

เริ่มประกาศ class OutboxService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 17**

```ts
  /** เขียน outbox_events ใน transaction เดียวกัน */
```

คอมเมนต์: เขียน outbox_events ใน transaction เดียวกัน

**บรรทัด 18–20**

```ts
  async enqueue(tx: unknown, type: string, payload: unknown, idempotencyKey: string) {
    // TODO
  }
```

ฟังก์ชัน enqueue รับ tx, ชนิด, payload, idempotencyKey (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 22**

```ts
  /** ดึง event ที่ยังไม่ส่ง (lock กันซ้ำ) */
```

คอมเมนต์: ดึง event ที่ยังไม่ส่ง (lock กันซ้ำ)

**บรรทัด 23–25**

```ts
  async fetchPending(limit: number) {
    // TODO
  }
```

ฟังก์ชัน fetchPending รับ limit (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 27**

```ts
  /** ทำเครื่องหมายว่าส่งเข้าคิวแล้ว */
```

คอมเมนต์: ทำเครื่องหมายว่าส่งเข้าคิวแล้ว

**บรรทัด 28–30**

```ts
  async markDispatched(eventId: string) {
    // TODO
  }
```

ฟังก์ชัน markDispatched รับ eventId (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 32**

```ts
  /** บันทึกความล้มเหลว + เพิ่ม retry count */
```

คอมเมนต์: บันทึกความล้มเหลว + เพิ่ม retry count

**บรรทัด 33–35**

```ts
  async markFailed(eventId: string, error: string) {
    // TODO
  }
```

ฟังก์ชัน markFailed รับ eventId, ข้อผิดพลาด (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
}
```

ปิด class / รูปร่างข้อมูล
