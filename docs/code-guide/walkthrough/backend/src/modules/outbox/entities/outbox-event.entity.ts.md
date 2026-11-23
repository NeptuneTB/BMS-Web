# `backend/src/modules/outbox/entities/outbox-event.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/outbox/entities/outbox-event.entity.ts`](../../../../../../../../backend/src/modules/outbox/entities/outbox-event.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "คิวงานเบื้องหลัง (Outbox)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** แถวใน outbox_events */
```

คอมเมนต์: แถวใน outbox_events

**บรรทัด 12**

```ts
export interface OutboxEvent {
```

เริ่มประกาศ รูปร่างข้อมูล OutboxEvent และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 13**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 14**

```ts
  type: string;
```

type — ชนิด (ข้อความ)

**บรรทัด 15**

```ts
  payload: unknown;
```

payload — ข้อมูลของงาน (ข้อมูลใดก็ได้)

**บรรทัด 16**

```ts
  idempotencyKey: string;
```

idempotencyKey — กุญแจกันทำซ้ำ (ข้อความ)

**บรรทัด 17**

```ts
  status: 'PENDING' | 'DISPATCHED' | 'FAILED';
```

status — สถานะ (เลือกได้: 'PENDING' | 'DISPATCHED' | 'FAILED')

**บรรทัด 18**

```ts
  attempts: number;
```

attempts — จำนวนครั้งที่ลองส่ง (ตัวเลข)

**บรรทัด 19**

```ts
  lastError?: string;
```

lastError — ข้อผิดพลาดล่าสุด (ข้อความ, ไม่บังคับ)

**บรรทัด 20**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 21**

```ts
  dispatchedAt?: Date;
```

dispatchedAt — เวลาที่ส่งเข้าคิวแล้ว (วันเวลา, ไม่บังคับ)

**บรรทัด 22**

```ts
}
```

ปิด class / รูปร่างข้อมูล
