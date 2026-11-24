# `backend/src/modules/audit-logs/audit-logs.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/audit-logs/`](README.md) · ไฟล์จริง: [`backend/src/modules/audit-logs/audit-logs.controller.ts`](../../../../../../backend/src/modules/audit-logs/audit-logs.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "บันทึกการใช้งาน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/audit-logs/audit-logs.service.ts`](audit-logs.service.ts.md)
- [`backend/src/modules/audit-logs/dto/create-audit-logs.dto.ts`](dto/create-audit-logs.dto.ts.md)
- [`backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts`](dto/query-audit-logs.dto.ts.md)
- [`backend/src/modules/audit-logs/dto/update-audit-logs.dto.ts`](dto/update-audit-logs.dto.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/audit-logs/audit-logs.module.ts`](audit-logs.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 2**

```ts
import { AuditLogsService } from './audit-logs.service.ts';
```

ดึง AuditLogsService (ตัวทำงาน) มาใช้ — จากไฟล์ audit-logs.service.ts

**บรรทัด 3**

```ts
import { CreateAuditLogsDto } from './dto/create-audit-logs.dto.ts';
```

ดึง CreateAuditLogsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-audit-logs.dto.ts

**บรรทัด 4**

```ts
import { UpdateAuditLogsDto } from './dto/update-audit-logs.dto.ts';
```

ดึง UpdateAuditLogsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-audit-logs.dto.ts

**บรรทัด 5**

```ts
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto.ts';
```

ดึง QueryAuditLogsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-audit-logs.dto.ts

**บรรทัด 7**

```ts
/** Audit Log (อ่านอย่างเดียวจาก API) — /audit-logs */
```

คอมเมนต์: Audit Log (อ่านอย่างเดียวจาก API) — /audit-logs

**บรรทัด 8**

```ts
@Controller('audit-logs')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/audit-logs

**บรรทัด 9**

```ts
export class AuditLogsController {
```

เริ่มประกาศ class AuditLogsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: AuditLogsService) {}
```

ขอใช้ AuditLogsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/audit-logs

**บรรทัด 14–16**

```ts
  findAll(@Query() query: QueryAuditLogsDto) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 18**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 19**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/audit-logs/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 20–22**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 21: ยังไม่ได้ทำ (TODO)
- บรรทัด 22: ปิดฟังก์ชัน

**บรรทัด 24**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 25**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/audit-logs

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateAuditLogsDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 31**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/audit-logs/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateAuditLogsDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 37**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/audit-logs/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 38–40**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
}
```

ปิด class / รูปร่างข้อมูล
