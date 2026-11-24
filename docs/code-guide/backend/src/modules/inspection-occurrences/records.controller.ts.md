# `backend/src/modules/inspection-occurrences/records.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/records.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอของ Request (/records): สร้าง ดู แก้ คัดลอก ลบ งานตรวจตาม mockup

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](dto/create-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/record-filter.dto.ts`](dto/record-filter.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](dto/update-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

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

**บรรทัด 4**

```ts
import { UpdateRecordDto, DuplicateRecordDto } from './dto/update-record.dto.ts';
```

ดึง UpdateRecordDto (แบบฟอร์มข้อมูล), DuplicateRecordDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-record.dto.ts

**บรรทัด 5**

```ts
import { RecordFilterDto } from './dto/record-filter.dto.ts';
```

ดึง RecordFilterDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ record-filter.dto.ts

**บรรทัด 7**

```ts
/** All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด */
```

คอมเมนต์: All Requests ของแต่ละอุปกรณ์ + แผงรายละเอียด

**บรรทัด 8**

```ts
@Controller('records')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/records

**บรรทัด 9**

```ts
export class RecordsController {
```

เริ่มประกาศ class RecordsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 10**

```ts
  constructor(private readonly service: RecordsService) {}
```

ขอใช้ RecordsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 12**

```ts
  /** รายการ (?deviceId=&cat=) */
```

คอมเมนต์: รายการ (?deviceId=&cat=)

**บรรทัด 13**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records

**บรรทัด 14–16**

```ts
  findAll(@Query() filter: RecordFilterDto) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรองจากส่วน ?... ของ URL
- บรรทัด 15: ยังไม่ได้ทำ (TODO)
- บรรทัด 16: ปิดฟังก์ชัน

**บรรทัด 18**

```ts
  /** งานที่กำลังจะมาถึง (Home) */
```

คอมเมนต์: งานที่กำลังจะมาถึง (Home)

**บรรทัด 19**

```ts
  @Get('upcoming')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/upcoming

**บรรทัด 20–22**

```ts
  upcoming() {
    // TODO
  }
```

ฟังก์ชัน upcoming
- บรรทัด 21: ยังไม่ได้ทำ (TODO)
- บรรทัด 22: ปิดฟังก์ชัน

**บรรทัด 24**

```ts
  /** รายการที่ใกล้วันนี้ที่สุด */
```

คอมเมนต์: รายการที่ใกล้วันนี้ที่สุด

**บรรทัด 25**

```ts
  @Get('nearest/:deviceId')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/nearest/:deviceId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 26–28**

```ts
  pickNearest(@Param('deviceId') deviceId: string) {
    // TODO
  }
```

ฟังก์ชัน pickNearest รับ รหัสอุปกรณ์ จาก URL
- บรรทัด 27: ยังไม่ได้ทำ (TODO)
- บรรทัด 28: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
  /** รายละเอียดรายการ */
```

คอมเมนต์: รายละเอียดรายการ

**บรรทัด 31**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 32–34**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** เพิ่มรายการ */
```

คอมเมนต์: เพิ่มรายการ

**บรรทัด 37**

```ts
  @Post()
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records

**บรรทัด 38–40**

```ts
  create(@Body() dto: CreateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 39: ยังไม่ได้ทำ (TODO)
- บรรทัด 40: ปิดฟังก์ชัน

**บรรทัด 42**

```ts
  /** แก้ไขรายการ */
```

คอมเมนต์: แก้ไขรายการ

**บรรทัด 43**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/records/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 44–46**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** Edit ทีละส่วน */
```

คอมเมนต์: Edit ทีละส่วน

**บรรทัด 49**

```ts
  @Patch(':id/sections/:section')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/records/:id/sections/:section (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 50–52**

```ts
  updateSection(@Param('id') id: string, @Param('section') section: string, @Body() data: UpdateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน updateSection รับ รหัส จาก URL, ส่วนที่แก้ จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 54**

```ts
  /** Duplicate */
```

คอมเมนต์: Duplicate

**บรรทัด 55**

```ts
  @Post(':id/duplicate')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records/:id/duplicate (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 56–58**

```ts
  duplicate(@Param('id') id: string, @Body() dto: DuplicateRecordDto) {
    // TODO
  }
```

ฟังก์ชัน duplicate รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 60**

```ts
  /** Mark as Completed (Admin เท่านั้น) */
```

คอมเมนต์: Mark as Completed — ใช้ได้เฉพาะ Admin

**บรรทัด 61**

```ts
  @Post(':id/complete')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records/:id/complete (:id คือรหัส Request)

**บรรทัด 62–64**

```ts
  markCompleted(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน markCompleted รับ รหัสจาก URL — ยังไม่ได้ทำ (TODO)

**บรรทัด 66**

```ts
  /** ช่างส่งงาน -> รอการยืนยัน */
```

คอมเมนต์: ช่างส่งงาน → สถานะเป็น รอการยืนยัน

**บรรทัด 67**

```ts
  @Post(':id/submit')
```

ป้าย @Post — รับคำขอ POST ที่ /api/v1/records/:id/submit

**บรรทัด 68–70**

```ts
  submit(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน submit รับ รหัสจาก URL — ยังไม่ได้ทำ (TODO)

**บรรทัด 72**

```ts
  /** Admin ยืนยันงาน -> เสร็จสิ้น */
```

คอมเมนต์: Admin ยืนยันงาน → สถานะเป็น เสร็จสิ้น

**บรรทัด 73**

```ts
  @Post(':id/confirm')
```

ป้าย @Post — รับคำขอ POST ที่ /api/v1/records/:id/confirm

**บรรทัด 74–76**

```ts
  confirm(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน confirm รับ รหัสจาก URL — ยังไม่ได้ทำ (TODO)

**บรรทัด 78**

```ts
  /** Admin ส่งงานกลับให้ช่างแก้ -> กำลังดำเนินการ */
```

คอมเมนต์: Admin ส่งงานกลับให้ช่างแก้ → สถานะกลับเป็น กำลังดำเนินการ

**บรรทัด 79**

```ts
  @Post(':id/reject')
```

ป้าย @Post — รับคำขอ POST ที่ /api/v1/records/:id/reject

**บรรทัด 80–82**

```ts
  reject(@Param('id') id: string, @Body('note') note?: string) {
    // TODO
  }
```

ฟังก์ชัน reject รับ รหัสจาก URL และหมายเหตุ (note) จากข้อมูลที่ส่งมา (ไม่บังคับ) — ยังไม่ได้ทำ (TODO)

**บรรทัด 84**

```ts
  /** Export */
```

คอมเมนต์: Export

**บรรทัด 85**

```ts
  @Get(':id/export')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:id/export (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 86–88**

```ts
  exportRecord(@Param('id') id: string, @Query('format') format: string) {
    // TODO
  }
```

ฟังก์ชัน exportRecord รับ รหัส จาก URL
- บรรทัด 69: ยังไม่ได้ทำ (TODO)
- บรรทัด 70: ปิดฟังก์ชัน

**บรรทัด 90**

```ts
  /** Delete (Admin) */
```

คอมเมนต์: Delete (Admin)

**บรรทัด 91**

```ts
  @Delete(':id')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/records/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 92–94**

```ts
  remove(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส จาก URL
- บรรทัด 75: ยังไม่ได้ทำ (TODO)
- บรรทัด 76: ปิดฟังก์ชัน

**บรรทัด 95**

```ts
}
```

ปิด class / รูปร่างข้อมูล
