# `backend/src/modules/reports/reports.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/reports/reports.controller.ts`](../../../../../../../backend/src/modules/reports/reports.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "รายงาน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Controller, Get, Param, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Get, Param, Post, Query

**บรรทัด 17**

```ts
import { ReportsService } from './reports.service.ts';
```

ดึง ReportsService (ตัวทำงาน) มาใช้ — จากไฟล์ reports.service.ts

**บรรทัด 18**

```ts
import { PaginationDto } from '../../common/dto/pagination.dto.ts';
```

ดึง PaginationDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ pagination.dto.ts

**บรรทัด 20**

```ts
/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) — /reports */
```

คอมเมนต์: รายงาน + Export PDF/Excel (สร้างผ่าน worker) — /reports

**บรรทัด 21**

```ts
@Controller('reports')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/reports

**บรรทัด 22**

```ts
export class ReportsController {
```

เริ่มประกาศ class ReportsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 23**

```ts
  constructor(private readonly service: ReportsService) {}
```

ขอใช้ ReportsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 25**

```ts
  /** ข้อมูลรายงานตามชนิด */
```

คอมเมนต์: ข้อมูลรายงานตามชนิด

**บรรทัด 26**

```ts
  @Get(':type')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/reports/:type (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 27–29**

```ts
  getReport(@Param('type') type: string, @Query() query: PaginationDto) {
    // TODO
  }
```

ฟังก์ชัน getReport รับ ชนิด จาก URL, ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** Export PDF / Excel */
```

คอมเมนต์: Export PDF / Excel

**บรรทัด 32**

```ts
  @Post(':type/export')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/reports/:type/export (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 33–35**

```ts
  requestExport(@Param('type') type: string, @Query('format') format: string) {
    // TODO
  }
```

ฟังก์ชัน requestExport รับ ชนิด จาก URL
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 37**

```ts
  /** สถานะ export */
```

คอมเมนต์: สถานะ export

**บรรทัด 38**

```ts
  @Get('exports/:jobId')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/reports/exports/:jobId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 39–41**

```ts
  getExportStatus(@Param('jobId') jobId: string) {
    // TODO
  }
```

ฟังก์ชัน getExportStatus รับ รหัสงานเบื้องหลัง จาก URL
- บรรทัด 25: ยังไม่ได้ทำ (TODO)
- บรรทัด 26: ปิดฟังก์ชัน

**บรรทัด 43**

```ts
  /** ดาวน์โหลด */
```

คอมเมนต์: ดาวน์โหลด

**บรรทัด 44**

```ts
  @Get('exports/:jobId/download')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/reports/exports/:jobId/download (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 45–47**

```ts
  downloadExport(@Param('jobId') jobId: string) {
    // TODO
  }
```

ฟังก์ชัน downloadExport รับ รหัสงานเบื้องหลัง จาก URL
- บรรทัด 31: ยังไม่ได้ทำ (TODO)
- บรรทัด 32: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
}
```

ปิด class / รูปร่างข้อมูล
