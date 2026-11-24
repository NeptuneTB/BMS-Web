# `backend/src/modules/reports/reports.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/reports.controller.ts`](../../../../../../backend/src/modules/reports/reports.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "รายงาน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/dto/pagination.dto.ts`](../../common/dto/pagination.dto.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](reports.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/reports.module.ts`](reports.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Controller, Get, Param, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Param, Post, Query

**บรรทัด 2**

```ts
import { ReportsService } from './reports.service.ts';
```

ดึง ReportsService (ตัวทำงาน) มาใช้ — จากไฟล์ reports.service.ts

**บรรทัด 3**

```ts
import { PaginationDto } from '../../common/dto/pagination.dto.ts';
```

ดึง PaginationDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ pagination.dto.ts

**บรรทัด 5**

```ts
/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) — /reports */
```

คอมเมนต์: รายงาน + Export PDF/Excel (สร้างผ่าน worker) — /reports

**บรรทัด 6**

```ts
@Controller('reports')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/reports

**บรรทัด 7**

```ts
export class ReportsController {
```

เริ่มประกาศ class ReportsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 8**

```ts
  constructor(private readonly service: ReportsService) {}
```

ขอใช้ ReportsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 10**

```ts
  /** ข้อมูลรายงานตามชนิด */
```

คอมเมนต์: ข้อมูลรายงานตามชนิด

**บรรทัด 11**

```ts
  @Get(':type')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/reports/:type (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 12–14**

```ts
  getReport(@Param('type') type: string, @Query() query: PaginationDto) {
    // TODO
  }
```

ฟังก์ชัน getReport รับ ชนิด จาก URL, ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** Export PDF / Excel */
```

คอมเมนต์: Export PDF / Excel

**บรรทัด 17**

```ts
  @Post(':type/export')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/reports/:type/export (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 18–20**

```ts
  requestExport(@Param('type') type: string, @Query('format') format: string) {
    // TODO
  }
```

ฟังก์ชัน requestExport รับ ชนิด จาก URL
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 22**

```ts
  /** สถานะ export */
```

คอมเมนต์: สถานะ export

**บรรทัด 23**

```ts
  @Get('exports/:jobId')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/reports/exports/:jobId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 24–26**

```ts
  getExportStatus(@Param('jobId') jobId: string) {
    // TODO
  }
```

ฟังก์ชัน getExportStatus รับ รหัสงานเบื้องหลัง จาก URL
- บรรทัด 25: ยังไม่ได้ทำ (TODO)
- บรรทัด 26: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** ดาวน์โหลด */
```

คอมเมนต์: ดาวน์โหลด

**บรรทัด 29**

```ts
  @Get('exports/:jobId/download')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/reports/exports/:jobId/download (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 30–32**

```ts
  downloadExport(@Param('jobId') jobId: string) {
    // TODO
  }
```

ฟังก์ชัน downloadExport รับ รหัสงานเบื้องหลัง จาก URL
- บรรทัด 31: ยังไม่ได้ทำ (TODO)
- บรรทัด 32: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
}
```

ปิด class / รูปร่างข้อมูล
