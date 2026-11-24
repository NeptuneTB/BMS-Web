# `backend/src/modules/inspection-templates/inspection-templates.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-templates/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-templates/inspection-templates.controller.ts`](../../../../../../backend/src/modules/inspection-templates/inspection-templates.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "แม่แบบ Checklist" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-templates/dto/create-inspection-templates.dto.ts`](dto/create-inspection-templates.dto.ts.md)
- [`backend/src/modules/inspection-templates/dto/query-inspection-templates.dto.ts`](dto/query-inspection-templates.dto.ts.md)
- [`backend/src/modules/inspection-templates/dto/update-inspection-templates.dto.ts`](dto/update-inspection-templates.dto.ts.md)
- [`backend/src/modules/inspection-templates/inspection-templates.service.ts`](inspection-templates.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-templates/inspection-templates.module.ts`](inspection-templates.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 2**

```ts
import { InspectionTemplatesService } from './inspection-templates.service.ts';
```

ดึง InspectionTemplatesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-templates.service.ts

**บรรทัด 3**

```ts
import { CreateInspectionTemplatesDto } from './dto/create-inspection-templates.dto.ts';
```

ดึง CreateInspectionTemplatesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-inspection-templates.dto.ts

**บรรทัด 4**

```ts
import { UpdateInspectionTemplatesDto } from './dto/update-inspection-templates.dto.ts';
```

ดึง UpdateInspectionTemplatesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-inspection-templates.dto.ts

**บรรทัด 5**

```ts
import { QueryInspectionTemplatesDto } from './dto/query-inspection-templates.dto.ts';
```

ดึง QueryInspectionTemplatesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-inspection-templates.dto.ts

**บรรทัด 7**

```ts
/** แม่แบบ Checklist การตรวจ — /inspection-templates */
```

คอมเมนต์: แม่แบบ Checklist การตรวจ — /inspection-templates

**บรรทัด 8**

```ts
@Controller('inspection-templates')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/inspection-templates

**บรรทัด 9**

```ts
export class InspectionTemplatesController {
```

เริ่มประกาศ class InspectionTemplatesController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: InspectionTemplatesService) {}
```

ขอใช้ InspectionTemplatesService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/inspection-templates

**บรรทัด 14–16**

```ts
  findAll(@Query() query: QueryInspectionTemplatesDto) {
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

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/inspection-templates/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-templates

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateInspectionTemplatesDto) {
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

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/inspection-templates/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateInspectionTemplatesDto) {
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

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/inspection-templates/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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
  /** เพิ่มหัวข้อ */
```

คอมเมนต์: เพิ่มหัวข้อ

**บรรทัด 43**

```ts
  @Post(':id/items')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-templates/:id/items (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 44–46**

```ts
  addItem(@Param('id') id: string, @Body() dto: CreateInspectionTemplatesDto) {
    // TODO
  }
```

ฟังก์ชัน addItem รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** ออกเวอร์ชันใหม่ */
```

คอมเมนต์: ออกเวอร์ชันใหม่

**บรรทัด 49**

```ts
  @Post(':id/publish')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-templates/:id/publish (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 50–52**

```ts
  publishVersion(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน publishVersion รับ รหัส จาก URL
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
}
```

ปิด class / รูปร่างข้อมูล
