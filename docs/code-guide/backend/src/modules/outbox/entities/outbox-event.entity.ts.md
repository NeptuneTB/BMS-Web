# `backend/src/modules/outbox/entities/outbox-event.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/outbox/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/outbox/entities/outbox-event.entity.ts`](../../../../../../../backend/src/modules/outbox/entities/outbox-event.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "คิวงานเบื้องหลัง (Outbox)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แถวใน outbox_events */
```

คอมเมนต์: แถวใน outbox_events

**บรรทัด 2**

```ts
export interface OutboxEvent {
```

เริ่มประกาศ รูปร่างข้อมูล OutboxEvent และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  type: string;
```

type — ชนิด (ข้อความ)

**บรรทัด 5**

```ts
  payload: unknown;
```

payload — ข้อมูลของงาน (ข้อมูลใดก็ได้)

**บรรทัด 6**

```ts
  idempotencyKey: string;
```

idempotencyKey — กุญแจกันทำซ้ำ (ข้อความ)

**บรรทัด 7**

```ts
  status: 'PENDING' | 'DISPATCHED' | 'FAILED';
```

status — สถานะ (เลือกได้: 'PENDING' | 'DISPATCHED' | 'FAILED')

**บรรทัด 8**

```ts
  attempts: number;
```

attempts — จำนวนครั้งที่ลองส่ง (ตัวเลข)

**บรรทัด 9**

```ts
  lastError?: string;
```

lastError — ข้อผิดพลาดล่าสุด (ข้อความ, ไม่บังคับ)

**บรรทัด 10**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 11**

```ts
  dispatchedAt?: Date;
```

dispatchedAt — เวลาที่ส่งเข้าคิวแล้ว (วันเวลา, ไม่บังคับ)

**บรรทัด 12**

```ts
}
```

ปิด class / รูปร่างข้อมูล
