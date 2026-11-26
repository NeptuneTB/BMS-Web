# `backend/src/modules/notifications/notifications.module.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notifications.module.ts`](../../../../../../backend/src/modules/notifications/notifications.module.ts) · 21 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูลแจ้งเตือน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/notifications/notification-generator.service.ts`](notification-generator.service.ts.md) — `NotificationGeneratorService`
- [`backend/src/modules/notifications/notification-rules.service.ts`](notification-rules.service.ts.md) — `NotificationRulesService`
- [`backend/src/modules/notifications/notifications.controller.ts`](notifications.controller.ts.md) — `NotificationRulesController`, `NotificationsController`
- [`backend/src/modules/notifications/notifications.service.ts`](notifications.service.ts.md) — `NotificationsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NotificationsModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 11](../../../../../../backend/src/modules/notifications/notifications.module.ts#L11)

```ts
export class NotificationsModule {}
```

กระดิ่งแจ้งเตือน (ตาราง notifications) + กฎแจ้งเตือนที่ตั้งได้ — Worker ใช้ NotificationGeneratorService สร้างแจ้งเตือน
