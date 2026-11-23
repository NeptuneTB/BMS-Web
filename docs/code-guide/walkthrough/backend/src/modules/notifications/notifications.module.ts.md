# `backend/src/modules/notifications/notifications.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/notifications/notifications.module.ts`](../../../../../../../backend/src/modules/notifications/notifications.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "การแจ้งเตือน (กระดิ่ง)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 21**

```ts
import { NotificationsController } from './notifications.controller.ts';
```

ดึง NotificationsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ notifications.controller.ts

**บรรทัด 22**

```ts
import { NotificationsService } from './notifications.service.ts';
```

ดึง NotificationsService (ตัวทำงาน) มาใช้ — จากไฟล์ notifications.service.ts

**บรรทัด 23**

```ts
import { NotificationsRepository } from './notifications.repository.ts';
```

ดึง NotificationsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ notifications.repository.ts

**บรรทัด 24**

```ts
import { NotificationRulesService } from './notification-rules.service.ts';
```

ดึง NotificationRulesService (ตัวทำงาน) มาใช้ — จากไฟล์ notification-rules.service.ts

**บรรทัด 25**

```ts
import { NotificationDeliveryService } from './notification-delivery.service.ts';
```

ดึง NotificationDeliveryService (ตัวทำงาน) มาใช้ — จากไฟล์ notification-delivery.service.ts

**บรรทัด 27–31**

```ts
@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, NotificationsRepository, NotificationRulesService, NotificationDeliveryService],
  exports: [NotificationsService, NotificationRulesService, NotificationDeliveryService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: NotificationsController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: NotificationsService, NotificationsRepository, NotificationRulesService, NotificationDeliveryService
- exports = ให้โมดูลอื่นยืมใช้ได้: NotificationsService, NotificationRulesService, NotificationDeliveryService

**บรรทัด 32**

```ts
export class NotificationsModule {}
```

ประกาศ class NotificationsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
