# `backend/src/modules/inspection-occurrences/my-requests.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/my-requests.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอของ My Request (/my-requests): ดูและแจ้งงานของตัวเอง

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](dto/create-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Get, Post } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Post

**บรรทัด 2**

```ts
import { RecordsService } from './records.service.ts';
```

ดึง RecordsService (ตัวทำงาน) มาใช้ — จากไฟล์ records.service.ts

**บรรทัด 3**

```ts
import { CreateRecordDto } from './dto/create-record.dto.ts';
```

ดึง CreateRecordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-record.dto.ts

**บรรทัด 5**

```ts
/** หน้า My Request (ผู้ใช้ทั่วไป + Admin) */
```

คอมเมนต์: หน้า My Request — ใช้ได้เฉพาะ Admin / Super Admin

**บรรทัด 6**

```ts
@Controller('my-requests')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/my-requests

**บรรทัด 7**

```ts
export class MyRequestsController {
```

เริ่มประกาศ class MyRequestsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 8**

```ts
  constructor(private readonly service: RecordsService) {}
```

ขอใช้ RecordsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 10**

```ts
  /** Request ที่ตัวเองแจ้ง */
```

คอมเมนต์: Request ที่ตัวเองแจ้ง

**บรรทัด 11**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/my-requests

**บรรทัด 12–14**

```ts
  findMine() {
    // TODO
  }
```

ฟังก์ชัน findMine
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** แจ้ง Request ใหม่ */
```

คอมเมนต์: แจ้ง Request ใหม่

**บรรทัด 17**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/my-requests

**บรรทัด 18–20**

```ts
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
}
```

ปิด class / รูปร่างข้อมูล
