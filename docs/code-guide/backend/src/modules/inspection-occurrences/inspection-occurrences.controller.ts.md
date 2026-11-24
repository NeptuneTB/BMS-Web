# `backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-occurrences/dto/create-inspection-occurrences.dto.ts`](dto/create-inspection-occurrences.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts`](dto/query-inspection-occurrences.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/update-inspection-occurrences.dto.ts`](dto/update-inspection-occurrences.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`](inspection-occurrences.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Put, Query

**บรรทัด 2**

```ts
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
```

ดึง InspectionOccurrencesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-occurrences.service.ts

**บรรทัด 3**

```ts
import { CreateInspectionOccurrencesDto } from './dto/create-inspection-occurrences.dto.ts';
```

ดึง CreateInspectionOccurrencesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-inspection-occurrences.dto.ts

**บรรทัด 4**

```ts
import { UpdateInspectionOccurrencesDto } from './dto/update-inspection-occurrences.dto.ts';
```

ดึง UpdateInspectionOccurrencesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-inspection-occurrences.dto.ts

**บรรทัด 5**

```ts
import { QueryInspectionOccurrencesDto } from './dto/query-inspection-occurrences.dto.ts';
```

ดึง QueryInspectionOccurrencesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-inspection-occurrences.dto.ts

**บรรทัด 7**

```ts
/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล — /inspection-occurrences */
```

คอมเมนต์: รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล — /inspection-occurrences

**บรรทัด 8**

```ts
@Controller('inspection-occurrences')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/inspection-occurrences

**บรรทัด 9**

```ts
export class InspectionOccurrencesController {
```

เริ่มประกาศ class InspectionOccurrencesController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: InspectionOccurrencesService) {}
```

ขอใช้ InspectionOccurrencesService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/inspection-occurrences

**บรรทัด 14–16**

```ts
  findAll(@Query() query: QueryInspectionOccurrencesDto) {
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

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/inspection-occurrences/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences

**บรรทัด 26–28**

```ts
  create(@Body() dto: CreateInspectionOccurrencesDto) {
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

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/inspection-occurrences/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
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

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/inspection-occurrences/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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
  /** มอบหมาย */
```

คอมเมนต์: มอบหมาย

**บรรทัด 43**

```ts
  @Post(':id/assign')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/assign (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 44–46**

```ts
  assign(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน assign รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** เริ่มตรวจ */
```

คอมเมนต์: เริ่มตรวจ

**บรรทัด 49**

```ts
  @Post(':id/start')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/start (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 50–52**

```ts
  start(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน start รับ รหัส จาก URL
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 54**

```ts
  /** บันทึกผลตรวจ */
```

คอมเมนต์: บันทึกผลตรวจ

**บรรทัด 55**

```ts
  @Put(':id/result')
```

ป้าย @Put — ฟังก์ชันถัดไปรับคำขอชนิด PUT (ขอแทนข้อมูล) ที่ /api/v1/inspection-occurrences/:id/result (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 56–58**

```ts
  saveResult(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน saveResult รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 60**

```ts
  /** ปิดรอบตรวจ */
```

คอมเมนต์: ปิดรอบตรวจ

**บรรทัด 61**

```ts
  @Post(':id/complete')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/complete (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 62–64**

```ts
  complete(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน complete รับ รหัส จาก URL
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 66**

```ts
  /** เลื่อนกำหนด */
```

คอมเมนต์: เลื่อนกำหนด

**บรรทัด 67**

```ts
  @Post(':id/reschedule')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/reschedule (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 68–70**

```ts
  reschedule(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน reschedule รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 69: ยังไม่ได้ทำ (TODO)
- บรรทัด 70: ปิดฟังก์ชัน

**บรรทัด 72**

```ts
  /** ข้ามรอบ */
```

คอมเมนต์: ข้ามรอบ

**บรรทัด 73**

```ts
  @Post(':id/skip')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/skip (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 74–76**

```ts
  skip(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน skip รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 75: ยังไม่ได้ทำ (TODO)
- บรรทัด 76: ปิดฟังก์ชัน

**บรรทัด 78**

```ts
  /** ยกเลิกรอบ */
```

คอมเมนต์: ยกเลิกรอบ

**บรรทัด 79**

```ts
  @Post(':id/cancel')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/cancel (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 80–82**

```ts
  cancel(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน cancel รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 81: ยังไม่ได้ทำ (TODO)
- บรรทัด 82: ปิดฟังก์ชัน

**บรรทัด 83**

```ts
}
```

ปิด class / รูปร่างข้อมูล
