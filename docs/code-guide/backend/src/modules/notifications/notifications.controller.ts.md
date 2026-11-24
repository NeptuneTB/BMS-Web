# `backend/src/modules/notifications/notifications.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notifications.controller.ts`](../../../../../../backend/src/modules/notifications/notifications.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "การแจ้งเตือน (กระดิ่ง)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/notifications/notifications.service.ts`](notifications.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Get, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Query

**บรรทัด 2**

```ts
import { NotificationsService } from './notifications.service.ts';
```

ดึง NotificationsService (ตัวทำงาน) มาใช้ — จากไฟล์ notifications.service.ts

**บรรทัด 4**

```ts
/** กระดิ่งแจ้งเตือน */
```

คอมเมนต์: กระดิ่งแจ้งเตือน

**บรรทัด 5**

```ts
@Controller('notifications')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/notifications

**บรรทัด 6**

```ts
export class NotificationsController {
```

เริ่มประกาศ class NotificationsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 7**

```ts
  constructor(private readonly service: NotificationsService) {}
```

ขอใช้ NotificationsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 9**

```ts
  /** แจ้งเตือนของอุปกรณ์ที่เลือก / ทั้งหมวด */
```

คอมเมนต์: แจ้งเตือนของอุปกรณ์ที่เลือก / ทั้งหมวด

**บรรทัด 10**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/notifications

**บรรทัด 11–13**

```ts
  list(@Query('deviceId') deviceId?: string, @Query('cat') cat?: string) {
    // TODO
  }
```

ฟังก์ชัน list
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 14**

```ts
}
```

ปิด class / รูปร่างข้อมูล
