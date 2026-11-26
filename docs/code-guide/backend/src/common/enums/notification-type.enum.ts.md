# `backend/src/common/enums/notification-type.enum.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/notification-type.enum.ts`](../../../../../../backend/src/common/enums/notification-type.enum.ts) · 13 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดแจ้งเตือนในกระดิ่ง (ใกล้ถึงกำหนด, เลยกำหนด, รอยืนยัน, Work Order ใหม่ ฯลฯ)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notification-generator.service.ts`](../../modules/notifications/notification-generator.service.ts.md)
- [`backend/src/modules/notifications/notification-rules.meta.ts`](../../modules/notifications/notification-rules.meta.ts.md)
- [`backend/src/modules/notifications/notification-rules.service.ts`](../../modules/notifications/notification-rules.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NotificationType`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../../backend/src/common/enums/notification-type.enum.ts#L2)

```ts
export const NotificationType = {
```

ชนิดแจ้งเตือนในกระดิ่ง — กฎของแต่ละชนิดอยู่ในตาราง notification_rules

### `NotificationType`

ชนิดข้อมูล (type) · export · [บรรทัด 12](../../../../../../backend/src/common/enums/notification-type.enum.ts#L12)

```ts
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
```
