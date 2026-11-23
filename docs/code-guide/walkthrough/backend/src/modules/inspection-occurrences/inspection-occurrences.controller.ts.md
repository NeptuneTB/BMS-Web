# `backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`](../../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "รอบตรวจ / Request / ปฏิทิน" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Put, Query

**บรรทัด 19**

```ts
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
```

ดึง InspectionOccurrencesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-occurrences.service.ts

**บรรทัด 20**

```ts
import { CreateInspectionOccurrencesDto } from './dto/create-inspection-occurrences.dto.ts';
```

ดึง CreateInspectionOccurrencesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-inspection-occurrences.dto.ts

**บรรทัด 21**

```ts
import { UpdateInspectionOccurrencesDto } from './dto/update-inspection-occurrences.dto.ts';
```

ดึง UpdateInspectionOccurrencesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-inspection-occurrences.dto.ts

**บรรทัด 22**

```ts
import { QueryInspectionOccurrencesDto } from './dto/query-inspection-occurrences.dto.ts';
```

ดึง QueryInspectionOccurrencesDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-inspection-occurrences.dto.ts

**บรรทัด 24**

```ts
/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล — /inspection-occurrences */
```

คอมเมนต์: รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล — /inspection-occurrences

**บรรทัด 25**

```ts
@Controller('inspection-occurrences')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/inspection-occurrences

**บรรทัด 26**

```ts
export class InspectionOccurrencesController {
```

เริ่มประกาศ class InspectionOccurrencesController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 27**

```ts
  constructor(private readonly service: InspectionOccurrencesService) {}
```

ขอใช้ InspectionOccurrencesService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 29**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 30**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/inspection-occurrences

**บรรทัด 31–33**

```ts
  findAll(@Query() query: QueryInspectionOccurrencesDto) {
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

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/inspection-occurrences/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences

**บรรทัด 43–45**

```ts
  create(@Body() dto: CreateInspectionOccurrencesDto) {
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

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/inspection-occurrences/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 49–51**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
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

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/inspection-occurrences/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 55–57**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 59**

```ts
  /** มอบหมาย */
```

คอมเมนต์: มอบหมาย

**บรรทัด 60**

```ts
  @Post(':id/assign')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/assign (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 61–63**

```ts
  assign(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน assign รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 65**

```ts
  /** เริ่มตรวจ */
```

คอมเมนต์: เริ่มตรวจ

**บรรทัด 66**

```ts
  @Post(':id/start')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/start (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 67–69**

```ts
  start(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน start รับ รหัส จาก URL
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 71**

```ts
  /** บันทึกผลตรวจ */
```

คอมเมนต์: บันทึกผลตรวจ

**บรรทัด 72**

```ts
  @Put(':id/result')
```

ป้าย @Put — ฟังก์ชันถัดไปรับคำขอชนิด PUT (ขอแทนข้อมูล) ที่ /api/v1/inspection-occurrences/:id/result (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 73–75**

```ts
  saveResult(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน saveResult รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 77**

```ts
  /** ปิดรอบตรวจ */
```

คอมเมนต์: ปิดรอบตรวจ

**บรรทัด 78**

```ts
  @Post(':id/complete')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/complete (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 79–81**

```ts
  complete(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน complete รับ รหัส จาก URL
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 83**

```ts
  /** เลื่อนกำหนด */
```

คอมเมนต์: เลื่อนกำหนด

**บรรทัด 84**

```ts
  @Post(':id/reschedule')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/reschedule (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 85–87**

```ts
  reschedule(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน reschedule รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 69: ยังไม่ได้ทำ (TODO)
- บรรทัด 70: ปิดฟังก์ชัน

**บรรทัด 89**

```ts
  /** ข้ามรอบ */
```

คอมเมนต์: ข้ามรอบ

**บรรทัด 90**

```ts
  @Post(':id/skip')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/skip (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 91–93**

```ts
  skip(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน skip รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 75: ยังไม่ได้ทำ (TODO)
- บรรทัด 76: ปิดฟังก์ชัน

**บรรทัด 95**

```ts
  /** ยกเลิกรอบ */
```

คอมเมนต์: ยกเลิกรอบ

**บรรทัด 96**

```ts
  @Post(':id/cancel')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/inspection-occurrences/:id/cancel (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 97–99**

```ts
  cancel(@Param('id') id: string, @Body() dto: UpdateInspectionOccurrencesDto) {
    // TODO
  }
```

ฟังก์ชัน cancel รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 81: ยังไม่ได้ทำ (TODO)
- บรรทัด 82: ปิดฟังก์ชัน

**บรรทัด 100**

```ts
}
```

ปิด class / รูปร่างข้อมูล
