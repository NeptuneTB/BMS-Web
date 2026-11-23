# `backend/src/modules/settings/settings.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/settings/settings.controller.ts`](../../../../../../../backend/src/modules/settings/settings.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "ค่าตั้งระบบ" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 19**

```ts
import { SettingsService } from './settings.service.ts';
```

ดึง SettingsService (ตัวทำงาน) มาใช้ — จากไฟล์ settings.service.ts

**บรรทัด 20**

```ts
import { CreateSettingsDto } from './dto/create-settings.dto.ts';
```

ดึง CreateSettingsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-settings.dto.ts

**บรรทัด 21**

```ts
import { UpdateSettingsDto } from './dto/update-settings.dto.ts';
```

ดึง UpdateSettingsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-settings.dto.ts

**บรรทัด 22**

```ts
import { QuerySettingsDto } from './dto/query-settings.dto.ts';
```

ดึง QuerySettingsDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-settings.dto.ts

**บรรทัด 24**

```ts
/** System Settings + Reference Data + Notification Rules — /settings */
```

คอมเมนต์: System Settings + Reference Data + Notification Rules — /settings

**บรรทัด 25**

```ts
@Controller('settings')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/settings

**บรรทัด 26**

```ts
export class SettingsController {
```

เริ่มประกาศ class SettingsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 27**

```ts
  constructor(private readonly service: SettingsService) {}
```

ขอใช้ SettingsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 29**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 30**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/settings

**บรรทัด 31–33**

```ts
  findAll(@Query() query: QuerySettingsDto) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 36**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/settings/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 37–39**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 21: ยังไม่ได้ทำ (TODO)
- บรรทัด 22: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 42**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/settings

**บรรทัด 43–45**

```ts
  create(@Body() dto: CreateSettingsDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 47**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 48**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/settings/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 49–51**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateSettingsDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 54**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/settings/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 55–57**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 58**

```ts
}
```

ปิด class / รูปร่างข้อมูล
