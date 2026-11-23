# `backend/src/modules/inspection-occurrences/calendar.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](../../../../../../../backend/src/modules/inspection-occurrences/calendar.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอของปฏิทิน (/calendar): งานรายเดือน/รายวัน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import { Controller, Get, Param, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Param, Query

**บรรทัด 15**

```ts
import { CalendarService } from './calendar.service.ts';
```

ดึง CalendarService (ตัวทำงาน) มาใช้ — จากไฟล์ calendar.service.ts

**บรรทัด 17**

```ts
/** ปฏิทิน */
```

คอมเมนต์: ปฏิทิน

**บรรทัด 18**

```ts
@Controller('calendar')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/calendar

**บรรทัด 19**

```ts
export class CalendarController {
```

เริ่มประกาศ class CalendarController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 20**

```ts
  constructor(private readonly service: CalendarService) {}
```

ขอใช้ CalendarService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 22**

```ts
  /** ปฏิทินรายเดือน */
```

คอมเมนต์: ปฏิทินรายเดือน

**บรรทัด 23**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/calendar

**บรรทัด 24–26**

```ts
  getMonth(@Query('year') year: string, @Query('month') month: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getMonth
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** ป๊อปอัพรายละเอียดวัน */
```

คอมเมนต์: ป๊อปอัพรายละเอียดวัน

**บรรทัด 29**

```ts
  @Get(':date')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/calendar/:date (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 30–32**

```ts
  getDay(@Param('date') date: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getDay รับ วันที่ จาก URL
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
}
```

ปิด class / รูปร่างข้อมูล
