# `backend/src/modules/dashboard/dashboard.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/dashboard/`](README.md) · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.controller.ts`](../../../../../../backend/src/modules/dashboard/dashboard.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "หน้าสรุปตัวเลข (Dashboard)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/dashboard/dashboard.service.ts`](dashboard.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.module.ts`](dashboard.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Get, Param, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Param, Query

**บรรทัด 2**

```ts
import { DashboardService } from './dashboard.service.ts';
```

ดึง DashboardService (ตัวทำงาน) มาใช้ — จากไฟล์ dashboard.service.ts

**บรรทัด 4**

```ts
/** ข้อมูล Dashboard — /dashboard */
```

คอมเมนต์: ข้อมูล Dashboard — /dashboard

**บรรทัด 5**

```ts
@Controller('dashboard')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/dashboard

**บรรทัด 6**

```ts
export class DashboardController {
```

เริ่มประกาศ class DashboardController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 7**

```ts
  constructor(private readonly service: DashboardService) {}
```

ขอใช้ DashboardService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 9**

```ts
  /** ตัวเลขสรุป */
```

คอมเมนต์: ตัวเลขสรุป

**บรรทัด 10**

```ts
  @Get('summary')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/dashboard/summary

**บรรทัด 11–13**

```ts
  summary() {
    // TODO
  }
```

ฟังก์ชัน summary
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 15**

```ts
  /** ผลงานแยกตามมิติ */
```

คอมเมนต์: ผลงานแยกตามมิติ

**บรรทัด 16**

```ts
  @Get('performance/:dimension')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/dashboard/performance/:dimension (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 17–19**

```ts
  performanceBy(@Param('dimension') dimension: string) {
    // TODO
  }
```

ฟังก์ชัน performanceBy รับ มิติที่แยกดู จาก URL
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** แนวโน้ม */
```

คอมเมนต์: แนวโน้ม

**บรรทัด 22**

```ts
  @Get('trend/:metric')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/dashboard/trend/:metric (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 23–25**

```ts
  trend(@Param('metric') metric: string, @Query('from') from: string, @Query('to') to: string) {
    // TODO
  }
```

ฟังก์ชัน trend รับ ตัวชี้วัด จาก URL
- บรรทัด 24: ยังไม่ได้ทำ (TODO)
- บรรทัด 25: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
}
```

ปิด class / รูปร่างข้อมูล
