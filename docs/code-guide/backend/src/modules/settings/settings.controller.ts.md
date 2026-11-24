# `backend/src/modules/settings/settings.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/settings/`](README.md) · ไฟล์จริง: [`backend/src/modules/settings/settings.controller.ts`](../../../../../../backend/src/modules/settings/settings.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "ค่าตั้งระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/settings/dto/create-settings.dto.ts`](dto/create-settings.dto.ts.md)
- [`backend/src/modules/settings/dto/query-settings.dto.ts`](dto/query-settings.dto.ts.md)
- [`backend/src/modules/settings/dto/update-settings.dto.ts`](dto/update-settings.dto.ts.md)
- [`backend/src/modules/settings/settings.service.ts`](settings.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/settings/settings.module.ts`](settings.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 2**

```ts
import { SettingsService } from './settings.service.ts';
```

ดึง SettingsService (ตัวทำงาน) มาใช้ — จากไฟล์ settings.service.ts

**บรรทัด 3**

```ts
import { CreateSettingsDto } from './dto/create-settings.dto.ts';
```

ดึง CreateSettingsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-settings.dto.ts

**บรรทัด 4**

```ts
import { UpdateSettingsDto } from './dto/update-settings.dto.ts';
```

ดึง UpdateSettingsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-settings.dto.ts

**บรรทัด 5**

```ts
import { QuerySettingsDto } from './dto/query-settings.dto.ts';
```

ดึง QuerySettingsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-settings.dto.ts

**บรรทัด 7**

```ts
/** System Settings + Reference Data + Notification Rules — /settings */
```

คอมเมนต์: System Settings + Reference Data + Notification Rules — /settings

**บรรทัด 8**

```ts
@Controller('settings')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/settings

**บรรทัด 9**

```ts
export class SettingsController {
```

เริ่มประกาศ class SettingsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: SettingsService) {}
```

ขอใช้ SettingsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/settings

**บรรทัด 14–16**

```ts
  findAll(@Query() query: QuerySettingsDto) {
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

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/settings/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/settings

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateSettingsDto) {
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

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/settings/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateSettingsDto) {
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

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/settings/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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
