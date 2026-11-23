# `backend/src/modules/notifications/notifications.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/notifications/notifications.controller.ts`](../../../../../../../backend/src/modules/notifications/notifications.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "การแจ้งเตือน (กระดิ่ง)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Controller, Get, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Query

**บรรทัด 16**

```ts
import { NotificationsService } from './notifications.service.ts';
```

ดึง NotificationsService (ตัวทำงาน) มาใช้ — จากไฟล์ notifications.service.ts

**บรรทัด 18**

```ts
/** กระดิ่งแจ้งเตือน */
```

คอมเมนต์: กระดิ่งแจ้งเตือน

**บรรทัด 19**

```ts
@Controller('notifications')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/notifications

**บรรทัด 20**

```ts
export class NotificationsController {
```

เริ่มประกาศ class NotificationsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 21**

```ts
  constructor(private readonly service: NotificationsService) {}
```

ขอใช้ NotificationsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 23**

```ts
  /** แจ้งเตือนของอุปกรณ์ที่เลือก / ทั้งหมวด */
```

คอมเมนต์: แจ้งเตือนของอุปกรณ์ที่เลือก / ทั้งหมวด

**บรรทัด 24**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/notifications

**บรรทัด 25–27**

```ts
  list(@Query('deviceId') deviceId?: string, @Query('cat') cat?: string) {
    // TODO
  }
```

ฟังก์ชัน list
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
}
```

ปิด class / รูปร่างข้อมูล
