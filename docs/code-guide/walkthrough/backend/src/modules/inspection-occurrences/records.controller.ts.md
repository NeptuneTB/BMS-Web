# `backend/src/modules/inspection-occurrences/records.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.controller.ts`](../../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอของ Request (/records): สร้าง ดู แก้ คัดลอก ลบ งานตรวจตาม mockup

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 18**

```ts
import { RecordsService } from './records.service.ts';
```

ดึง RecordsService (ตัวทำงาน) มาใช้ — จากไฟล์ records.service.ts

**บรรทัด 19**

```ts
import { CreateRecordDto } from './dto/create-record.dto.ts';
```

ดึง CreateRecordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-record.dto.ts

**บรรทัด 20**

```ts
import { UpdateRecordDto, DuplicateRecordDto } from './dto/update-record.dto.ts';
```

ดึง UpdateRecordDto (แบบฟอร์มข้อมูล), DuplicateRecordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-record.dto.ts

**บรรทัด 21**

```ts
import { RecordFilterDto } from './dto/record-filter.dto.ts';
```

ดึง RecordFilterDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ record-filter.dto.ts

**บรรทัด 23**

```ts
/** All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด */
```

คอมเมนต์: All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด

**บรรทัด 24**

```ts
@Controller('records')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/records

**บรรทัด 25**

```ts
export class RecordsController {
```

เริ่มประกาศ class RecordsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 26**

```ts
  constructor(private readonly service: RecordsService) {}
```

ขอใช้ RecordsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 28**

```ts
  /** รายการ (?deviceId=&cat=) */
```

คอมเมนต์: รายการ (?deviceId=&cat=)

**บรรทัด 29**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records

**บรรทัด 30–32**

```ts
  findAll(@Query() filter: RecordFilterDto) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 34**

```ts
  /** งานที่กำลังจะมาถึง (Home) */
```

คอมเมนต์: งานที่กำลังจะมาถึง (Home)

**บรรทัด 35**

```ts
  @Get('upcoming')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/upcoming

**บรรทัด 36–38**

```ts
  upcoming() {
    // TODO
  }
```

ฟังก์ชัน upcoming
- บรรทัด 21: ยังไม่ได้ทำ (TODO)
- บรรทัด 22: ปิดฟังก์ชัน

**บรรทัด 40**

```ts
  /** รายการที่ใกล้วันนี้ที่สุด */
```

คอมเมนต์: รายการที่ใกล้วันนี้ที่สุด

**บรรทัด 41**

```ts
  @Get('nearest/:deviceId')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/nearest/:deviceId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 42–44**

```ts
  pickNearest(@Param('deviceId') deviceId: string) {
    // TODO
  }
```

ฟังก์ชัน pickNearest รับ รหัสอุปกรณ์ จาก URL
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** รายละเอียดรายการ */
```

คอมเมนต์: รายละเอียดรายการ

**บรรทัด 47**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 48–50**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 52**

```ts
  /** เพิ่มรายการ */
```

คอมเมนต์: เพิ่มรายการ

**บรรทัด 53**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records

**บรรทัด 54–56**

```ts
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 58**

```ts
  /** แก้ไขรายการ */
```

คอมเมนต์: แก้ไขรายการ

**บรรทัด 59**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/records/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 60–62**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 64**

```ts
  /** Edit ทีละส่วน */
```

คอมเมนต์: Edit ทีละส่วน

**บรรทัด 65**

```ts
  @Patch(':id/sections/:section')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/records/:id/sections/:section (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 66–68**

```ts
  updateSection(@Param('id') id: string, @Param('section') section: string, @Body() data: UpdateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน updateSection รับ รหัส จาก URL, ส่วนที่แก้ จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 70**

```ts
  /** Duplicate */
```

คอมเมนต์: Duplicate

**บรรทัด 71**

```ts
  @Post(':id/duplicate')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records/:id/duplicate (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 72–74**

```ts
  duplicate(@Param('id') id: string, @Body() dto: DuplicateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน duplicate รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 76**

```ts
  /** Mark as Completed */
```

คอมเมนต์: Mark as Completed

**บรรทัด 77**

```ts
  @Post(':id/complete')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records/:id/complete (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 78–80**

```ts
  markCompleted(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน markCompleted รับ รหัส จาก URL
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 82**

```ts
  /** Export */
```

คอมเมนต์: Export

**บรรทัด 83**

```ts
  @Get(':id/export')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:id/export (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 84–86**

```ts
  exportRecord(@Param('id') id: string, @Query('format') format: string) {
    // TODO
  }
```

ฟังก์ชัน exportRecord รับ รหัส จาก URL
- บรรทัด 69: ยังไม่ได้ทำ (TODO)
- บรรทัด 70: ปิดฟังก์ชัน

**บรรทัด 88**

```ts
  /** Delete (Admin) */
```

คอมเมนต์: Delete (Admin)

**บรรทัด 89**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/records/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 90–92**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 75: ยังไม่ได้ทำ (TODO)
- บรรทัด 76: ปิดฟังก์ชัน

**บรรทัด 93**

```ts
}
```

ปิด class / รูปร่างข้อมูล
