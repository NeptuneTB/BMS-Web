# `backend/src/modules/inspection-occurrences/my-requests.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../../../../../../../backend/src/modules/inspection-occurrences/my-requests.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอของ My Request (/my-requests): ดูและแจ้งงานของตัวเอง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Body, Controller, Get, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Post

**บรรทัด 16**

```ts
import { RecordsService } from './records.service.ts';
```

ดึง RecordsService (ตัวทำงาน) มาใช้ — จากไฟล์ records.service.ts

**บรรทัด 17**

```ts
import { CreateRecordDto } from './dto/create-record.dto.ts';
```

ดึง CreateRecordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-record.dto.ts

**บรรทัด 19**

```ts
/** หน้า My Request (ผู้ใช้ทั่วไป + Admin) */
```

คอมเมนต์: หน้า My Request (ผู้ใช้ทั่วไป + Admin)

**บรรทัด 20**

```ts
@Controller('my-requests')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/my-requests

**บรรทัด 21**

```ts
export class MyRequestsController {
```

เริ่มประกาศ class MyRequestsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 22**

```ts
  constructor(private readonly service: RecordsService) {}
```

ขอใช้ RecordsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 24**

```ts
  /** Request ที่ตัวเองแจ้ง */
```

คอมเมนต์: Request ที่ตัวเองแจ้ง

**บรรทัด 25**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/my-requests

**บรรทัด 26–28**

```ts
  findMine() {
    // TODO
  }
```

ฟังก์ชัน findMine
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
  /** แจ้ง Request ใหม่ */
```

คอมเมนต์: แจ้ง Request ใหม่

**บรรทัด 31**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/my-requests

**บรรทัด 32–34**

```ts
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
}
```

ปิด class / รูปร่างข้อมูล
