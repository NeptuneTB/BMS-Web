# `backend/src/modules/maintenance-plans/maintenance-plans.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/maintenance-plans/`](README.md) · ไฟล์จริง: [`backend/src/modules/maintenance-plans/maintenance-plans.controller.ts`](../../../../../../backend/src/modules/maintenance-plans/maintenance-plans.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "แผนบำรุงรักษา" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/maintenance-plans/dto/create-maintenance-plans.dto.ts`](dto/create-maintenance-plans.dto.ts.md)
- [`backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`](dto/query-maintenance-plans.dto.ts.md)
- [`backend/src/modules/maintenance-plans/dto/update-maintenance-plans.dto.ts`](dto/update-maintenance-plans.dto.ts.md)
- [`backend/src/modules/maintenance-plans/maintenance-plans.service.ts`](maintenance-plans.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/maintenance-plans/maintenance-plans.module.ts`](maintenance-plans.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 2**

```ts
import { MaintenancePlansService } from './maintenance-plans.service.ts';
```

ดึง MaintenancePlansService (ตัวทำงาน) มาใช้ — จากไฟล์ maintenance-plans.service.ts

**บรรทัด 3**

```ts
import { CreateMaintenancePlansDto } from './dto/create-maintenance-plans.dto.ts';
```

ดึง CreateMaintenancePlansDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-maintenance-plans.dto.ts

**บรรทัด 4**

```ts
import { UpdateMaintenancePlansDto } from './dto/update-maintenance-plans.dto.ts';
```

ดึง UpdateMaintenancePlansDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-maintenance-plans.dto.ts

**บรรทัด 5**

```ts
import { QueryMaintenancePlansDto } from './dto/query-maintenance-plans.dto.ts';
```

ดึง QueryMaintenancePlansDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-maintenance-plans.dto.ts

**บรรทัด 7**

```ts
/** แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence) — /maintenance-plans */
```

คอมเมนต์: แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence) — /maintenance-plans

**บรรทัด 8**

```ts
@Controller('maintenance-plans')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/maintenance-plans

**บรรทัด 9**

```ts
export class MaintenancePlansController {
```

เริ่มประกาศ class MaintenancePlansController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: MaintenancePlansService) {}
```

ขอใช้ MaintenancePlansService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/maintenance-plans

**บรรทัด 14–16**

```ts
  findAll(@Query() query: QueryMaintenancePlansDto) {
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

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/maintenance-plans/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/maintenance-plans

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateMaintenancePlansDto) {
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

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/maintenance-plans/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateMaintenancePlansDto) {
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

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/maintenance-plans/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 38–40**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 42**

```ts
  /** เปิดใช้แผน */
```

คอมเมนต์: เปิดใช้แผน

**บรรทัด 43**

```ts
  @Post(':id/activate')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/maintenance-plans/:id/activate (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 44–46**

```ts
  activate(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน activate รับ รหัส จาก URL
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** ระงับแผน */
```

คอมเมนต์: ระงับแผน

**บรรทัด 49**

```ts
  @Post(':id/suspend')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/maintenance-plans/:id/suspend (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 50–52**

```ts
  suspend(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน suspend รับ รหัส จาก URL
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 54**

```ts
  /** ดูรอบตรวจล่วงหน้า */
```

คอมเมนต์: ดูรอบตรวจล่วงหน้า

**บรรทัด 55**

```ts
  @Get(':id/preview')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/maintenance-plans/:id/preview (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 56–58**

```ts
  previewOccurrences(@Param('id') id: string, @Query('until') until: string) {
    // TODO
  }
```

ฟังก์ชัน previewOccurrences รับ รหัส จาก URL
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 59**

```ts
}
```

ปิด class / รูปร่างข้อมูล
