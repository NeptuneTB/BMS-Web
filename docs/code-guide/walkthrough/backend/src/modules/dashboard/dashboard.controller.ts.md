# `backend/src/modules/dashboard/dashboard.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.controller.ts`](../../../../../../../backend/src/modules/dashboard/dashboard.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "หน้าสรุปตัวเลข (Dashboard)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Controller, Get, Param, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Param, Query

**บรรทัด 16**

```ts
import { DashboardService } from './dashboard.service.ts';
```

ดึง DashboardService (ตัวทำงาน) มาใช้ — จากไฟล์ dashboard.service.ts

**บรรทัด 18**

```ts
/** ข้อมูล Dashboard — /dashboard */
```

คอมเมนต์: ข้อมูล Dashboard — /dashboard

**บรรทัด 19**

```ts
@Controller('dashboard')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/dashboard

**บรรทัด 20**

```ts
export class DashboardController {
```

เริ่มประกาศ class DashboardController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 21**

```ts
  constructor(private readonly service: DashboardService) {}
```

ขอใช้ DashboardService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 23**

```ts
  /** ตัวเลขสรุป */
```

คอมเมนต์: ตัวเลขสรุป

**บรรทัด 24**

```ts
  @Get('summary')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/dashboard/summary

**บรรทัด 25–27**

```ts
  summary() {
    // TODO
  }
```

ฟังก์ชัน summary
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 29**

```ts
  /** ผลงานแยกตามมิติ */
```

คอมเมนต์: ผลงานแยกตามมิติ

**บรรทัด 30**

```ts
  @Get('performance/:dimension')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/dashboard/performance/:dimension (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 31–33**

```ts
  performanceBy(@Param('dimension') dimension: string) {
    // TODO
  }
```

ฟังก์ชัน performanceBy รับ มิติที่แยกดู จาก URL
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
  /** แนวโน้ม */
```

คอมเมนต์: แนวโน้ม

**บรรทัด 36**

```ts
  @Get('trend/:metric')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/dashboard/trend/:metric (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 37–39**

```ts
  trend(@Param('metric') metric: string, @Query('from') from: string, @Query('to') to: string) {
    // TODO
  }
```

ฟังก์ชัน trend รับ ตัวชี้วัด จาก URL
- บรรทัด 24: ยังไม่ได้ทำ (TODO)
- บรรทัด 25: ปิดฟังก์ชัน

**บรรทัด 40**

```ts
}
```

ปิด class / รูปร่างข้อมูล
