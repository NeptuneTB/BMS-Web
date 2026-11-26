# `backend/src/modules/outbox/outbox.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/outbox/`](README.md) · ไฟล์จริง: [`backend/src/modules/outbox/outbox.service.ts`](../../../../../../backend/src/modules/outbox/outbox.service.ts) · 85 บรรทัด

## ไฟล์นี้ทำอะไร

เขียน event ลงตาราง outbox_events ใน transaction เดียวกับข้อมูลธุรกิจ, ให้ Worker จองแถวไปส่ง (FOR UPDATE SKIP LOCKED) และบันทึกผลส่ง / ส่งไม่สำเร็จ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/modules/outbox/outbox.events.ts`](outbox.events.ts.md) — `OutboxEventType`, `OutboxPayloads`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/records.service.ts`](../inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/outbox/outbox.module.ts`](outbox.module.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../work-orders/work-orders.service.ts.md)
- [`backend/src/worker/outbox-dispatcher.service.ts`](../../worker/outbox-dispatcher.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ClaimedEvent`

ชนิดข้อมูล (type) · export · [บรรทัด 7](../../../../../../backend/src/modules/outbox/outbox.service.ts#L7)

```ts
export interface ClaimedEvent {
```

แถวที่ Worker ดึงไปส่ง

### `MAX_DISPATCH_ATTEMPTS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 15](../../../../../../backend/src/modules/outbox/outbox.service.ts#L15)

```ts
export const MAX_DISPATCH_ATTEMPTS = 10;
```

ส่งเข้า queue ไม่สำเร็จกี่ครั้งแล้วเลิก (FAILED)

### `OutboxService`

Service / Provider · export · [บรรทัด 21](../../../../../../backend/src/modules/outbox/outbox.service.ts#L21)

```ts
export class OutboxService
```

Outbox Pattern (architecture 8.4): เขียน event ใน transaction เดียวกับข้อมูลธุรกิจ
→ ข้อมูลบันทึกสำเร็จแต่ Redis ล่ม ก็ไม่ทำให้งานต่อเนื่อง (แจ้งเตือน / รอบถัดไป) หาย

#### `OutboxService.add`

method · [บรรทัด 26](../../../../../../backend/src/modules/outbox/outbox.service.ts#L26)

```ts
add<T extends OutboxEventType>( tx: Prisma.TransactionClient, type: T, payload: OutboxPayloads[T], )
```

เพิ่ม event — ส่ง `tx` ของ $transaction มาเพื่อให้สำเร็จ/ล้มพร้อมข้อมูลธุรกิจ

#### `OutboxService.claim`

method · [บรรทัด 40](../../../../../../backend/src/modules/outbox/outbox.service.ts#L40)

```ts
claim(limit = 50)
```

จอง event ที่ถึงเวลาส่ง (FOR UPDATE SKIP LOCKED: Worker หลายตัวไม่ได้ event เดียวกัน)
— ตั้งสถานะ DISPATCHED ไปก่อน ถ้าส่งเข้า queue ไม่สำเร็จค่อยคืนเป็น PENDING

#### `OutboxService.markDispatchFailed`

method · [บรรทัด 54](../../../../../../backend/src/modules/outbox/outbox.service.ts#L54)

```ts
async markDispatchFailed(e: ClaimedEvent, error: string)
```

ส่งเข้า queue ไม่สำเร็จ → ลองใหม่ภายหลัง (เว้นนานขึ้นเรื่อย ๆ) หรือ FAILED เมื่อครบจำนวนครั้ง

#### `OutboxService.markProcessFailed`

method · [บรรทัด 69](../../../../../../backend/src/modules/outbox/outbox.service.ts#L69)

```ts
async markProcessFailed(id: bigint, error: string)
```

processor ทำงานไม่สำเร็จจนหมดจำนวนครั้งที่ BullMQ ลองใหม่

#### `OutboxService.stats`

method · [บรรทัด 77](../../../../../../backend/src/modules/outbox/outbox.service.ts#L77)

```ts
async stats()
```

สรุปจำนวนตามสถานะ (ดูสุขภาพระบบ)
