# `backend/src/modules/notifications/notification-rules.meta.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notification-rules.meta.ts`](../../../../../../backend/src/modules/notifications/notification-rules.meta.ts) · 57 บรรทัด

## ไฟล์นี้ทำอะไร

คำอธิบายของกฎแจ้งเตือนแต่ละชนิดที่แสดงในหน้า Settings และบอกว่ากฎไหนตั้งค่าอะไรได้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/notification-type.enum.ts`](../../common/enums/notification-type.enum.ts.md) — `NotificationType`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notification-rules.service.ts`](notification-rules.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RULE_META`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 4](../../../../../../backend/src/modules/notifications/notification-rules.meta.ts#L4)

```ts
export const RULE_META: Record<
```

คำอธิบายกฎแต่ละชนิด (หน้า Settings) — roles: ตั้งบทบาทผู้รับได้, days: ตั้งจำนวนวันล่วงหน้าได้
