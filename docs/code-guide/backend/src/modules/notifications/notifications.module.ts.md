# `backend/src/modules/notifications/notifications.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notifications.module.ts`](../../../../../../backend/src/modules/notifications/notifications.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "การแจ้งเตือน (กระดิ่ง)" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/notifications/notification-delivery.service.ts`](notification-delivery.service.ts.md)
- [`backend/src/modules/notifications/notification-rules.service.ts`](notification-rules.service.ts.md)
- [`backend/src/modules/notifications/notifications.controller.ts`](notifications.controller.ts.md)
- [`backend/src/modules/notifications/notifications.repository.ts`](notifications.repository.ts.md)
- [`backend/src/modules/notifications/notifications.service.ts`](notifications.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 2**

```ts
import { NotificationsController } from './notifications.controller.ts';
```

ดึง NotificationsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ notifications.controller.ts

**บรรทัด 3**

```ts
import { NotificationsService } from './notifications.service.ts';
```

ดึง NotificationsService (ตัวทำงาน) มาใช้ — จากไฟล์ notifications.service.ts

**บรรทัด 4**

```ts
import { NotificationsRepository } from './notifications.repository.ts';
```

ดึง NotificationsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ notifications.repository.ts

**บรรทัด 5**

```ts
import { NotificationRulesService } from './notification-rules.service.ts';
```

ดึง NotificationRulesService (ตัวทำงาน) มาใช้ — จากไฟล์ notification-rules.service.ts

**บรรทัด 6**

```ts
import { NotificationDeliveryService } from './notification-delivery.service.ts';
```

ดึง NotificationDeliveryService (ตัวทำงาน) มาใช้ — จากไฟล์ notification-delivery.service.ts

**บรรทัด 8–12**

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

**บรรทัด 13**

```ts
export class NotificationsModule {}
```

ประกาศ class NotificationsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
