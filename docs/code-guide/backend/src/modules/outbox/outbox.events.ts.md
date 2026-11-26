# `backend/src/modules/outbox/outbox.events.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/outbox/`](README.md) · ไฟล์จริง: [`backend/src/modules/outbox/outbox.events.ts`](../../../../../../backend/src/modules/outbox/outbox.events.ts) · 25 บรรทัด

## ไฟล์นี้ทำอะไร

รายชื่อ event ทั้งหมดใน outbox และข้อมูลที่แนบไปกับแต่ละ event

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notification-generator.service.ts`](../notifications/notification-generator.service.ts.md)
- [`backend/src/modules/outbox/outbox.service.ts`](outbox.service.ts.md)
- [`backend/src/worker/outbox-dispatcher.service.ts`](../../worker/outbox-dispatcher.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `OutboxPayloads`

ชนิดข้อมูล (type) · export · [บรรทัด 5](../../../../../../backend/src/modules/outbox/outbox.events.ts#L5)

```ts
export interface OutboxPayloads {
```

ชนิด event ใน outbox_events และข้อมูลที่แนบไป
เขียนใน transaction เดียวกับการเปลี่ยนแปลงข้อมูล → Worker ส่งเข้า BullMQ → processor ทำงานต่อ (สร้างแจ้งเตือน / สร้างรอบถัดไป)

### `OutboxEventType`

ชนิดข้อมูล (type) · export · [บรรทัด 15](../../../../../../backend/src/modules/outbox/outbox.events.ts#L15)

```ts
export type OutboxEventType = keyof OutboxPayloads;
```

### `OUTBOX_EVENT_TYPES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 16](../../../../../../backend/src/modules/outbox/outbox.events.ts#L16)

```ts
export const OUTBOX_EVENT_TYPES = [
```
