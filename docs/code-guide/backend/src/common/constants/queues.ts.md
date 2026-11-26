# `backend/src/common/constants/queues.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/constants/`](README.md) · ไฟล์จริง: [`backend/src/common/constants/queues.ts`](../../../../../../backend/src/common/constants/queues.ts) · 9 บรรทัด

## ไฟล์นี้ทำอะไร

ชื่อคิวงานของ BullMQ (outbox และงานตั้งเวลา) ใช้ร่วมกันระหว่างตัวส่งและตัวรับงาน

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/worker/outbox-dispatcher.service.ts`](../../worker/outbox-dispatcher.service.ts.md)
- [`backend/src/worker/scheduler.service.ts`](../../worker/scheduler.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `QUEUES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/constants/queues.ts#L2)

```ts
export const QUEUES = {
```

ชื่อ Queue ของ BullMQ
