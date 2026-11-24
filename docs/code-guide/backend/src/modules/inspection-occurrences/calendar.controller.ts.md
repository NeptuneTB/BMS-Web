# `backend/src/modules/inspection-occurrences/calendar.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/calendar.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอของปฏิทิน (/calendar): งานรายเดือน/รายวัน

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-occurrences/calendar.service.ts`](calendar.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Get, Param, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Param, Query

**บรรทัด 2**

```ts
import { CalendarService } from './calendar.service.ts';
```

ดึง CalendarService (ตัวทำงาน) มาใช้ — จากไฟล์ calendar.service.ts

**บรรทัด 4**

```ts
/** ปฏิทิน */
```

คอมเมนต์: ปฏิทิน

**บรรทัด 5**

```ts
@Controller('calendar')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/calendar

**บรรทัด 6**

```ts
export class CalendarController {
```

เริ่มประกาศ class CalendarController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 7**

```ts
  constructor(private readonly service: CalendarService) {}
```

ขอใช้ CalendarService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 9**

```ts
  /** ปฏิทินรายเดือน */
```

คอมเมนต์: ปฏิทินรายเดือน

**บรรทัด 10**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/calendar

**บรรทัด 11–13**

```ts
  getMonth(@Query('year') year: string, @Query('month') month: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getMonth
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 15**

```ts
  /** ป๊อปอัพรายละเอียดวัน */
```

คอมเมนต์: ป๊อปอัพรายละเอียดวัน

**บรรทัด 16**

```ts
  @Get(':date')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/calendar/:date (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 17–19**

```ts
  getDay(@Param('date') date: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getDay รับ วันที่ จาก URL
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 20**

```ts
}
```

ปิด class / รูปร่างข้อมูล
