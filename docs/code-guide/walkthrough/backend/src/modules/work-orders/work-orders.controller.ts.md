# `backend/src/modules/work-orders/work-orders.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/work-orders/work-orders.controller.ts`](../../../../../../../backend/src/modules/work-orders/work-orders.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "งานซ่อม (Work Order)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```ts
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Delete, Get, Param, Patch, Post, Query

**บรรทัด 19**

```ts
import { WorkOrdersService } from './work-orders.service.ts';
```

ดึง WorkOrdersService (ตัวทำงาน) มาใช้ — จากไฟล์ work-orders.service.ts

**บรรทัด 20**

```ts
import { CreateWorkOrdersDto } from './dto/create-work-orders.dto.ts';
```

ดึง CreateWorkOrdersDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ create-work-orders.dto.ts

**บรรทัด 21**

```ts
import { UpdateWorkOrdersDto } from './dto/update-work-orders.dto.ts';
```

ดึง UpdateWorkOrdersDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-work-orders.dto.ts

**บรรทัด 22**

```ts
import { QueryWorkOrdersDto } from './dto/query-work-orders.dto.ts';
```

ดึง QueryWorkOrdersDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ query-work-orders.dto.ts

**บรรทัด 24**

```ts
/** แจ้งซ่อม / Work Order / มอบหมาย / ติดตามสถานะ — /work-orders */
```

คอมเมนต์: แจ้งซ่อม / Work Order / มอบหมาย / ติดตามสถานะ — /work-orders

**บรรทัด 25**

```ts
@Controller('work-orders')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/work-orders

**บรรทัด 26**

```ts
export class WorkOrdersController {
```

เริ่มประกาศ class WorkOrdersController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 27**

```ts
  constructor(private readonly service: WorkOrdersService) {}
```

ขอใช้ WorkOrdersService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 29**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 30**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/work-orders

**บรรทัด 31–33**

```ts
  findAll(@Query() query: QueryWorkOrdersDto) {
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

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/work-orders/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders

**บรรทัด 43–45**

```ts
  create(@Body() dto: CreateWorkOrdersDto) {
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

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/work-orders/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 49–51**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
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

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/work-orders/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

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
  /** เปลี่ยนสถานะ */
```

คอมเมนต์: เปลี่ยนสถานะ

**บรรทัด 60**

```ts
  @Post(':id/status')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders/:id/status (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 61–63**

```ts
  changeStatus(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }
```

ฟังก์ชัน changeStatus รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 45: ยังไม่ได้ทำ (TODO)
- บรรทัด 46: ปิดฟังก์ชัน

**บรรทัด 65**

```ts
  /** มอบหมาย */
```

คอมเมนต์: มอบหมาย

**บรรทัด 66**

```ts
  @Post(':id/assign')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders/:id/assign (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 67–69**

```ts
  assign(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }
```

ฟังก์ชัน assign รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 51: ยังไม่ได้ทำ (TODO)
- บรรทัด 52: ปิดฟังก์ชัน

**บรรทัด 71**

```ts
  /** เพิ่ม task */
```

คอมเมนต์: เพิ่ม task

**บรรทัด 72**

```ts
  @Post(':id/tasks')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders/:id/tasks (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 73–75**

```ts
  addTask(@Param('id') id: string, @Body() dto: CreateWorkOrdersDto) {
    // TODO
  }
```

ฟังก์ชัน addTask รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 57: ยังไม่ได้ทำ (TODO)
- บรรทัด 58: ปิดฟังก์ชัน

**บรรทัด 77**

```ts
  /** บันทึกการซ่อม */
```

คอมเมนต์: บันทึกการซ่อม

**บรรทัด 78**

```ts
  @Post(':id/notes')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders/:id/notes (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 79–81**

```ts
  addRepairNote(@Param('id') id: string, @Body() dto: UpdateWorkOrdersDto) {
    // TODO
  }
```

ฟังก์ชัน addRepairNote รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 83**

```ts
  /** ตรวจรับงาน */
```

คอมเมนต์: ตรวจรับงาน

**บรรทัด 84**

```ts
  @Post(':id/verify')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders/:id/verify (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 85–87**

```ts
  verify(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน verify รับ รหัส จาก URL
- บรรทัด 69: ยังไม่ได้ทำ (TODO)
- บรรทัด 70: ปิดฟังก์ชัน

**บรรทัด 89**

```ts
  /** ปิดงาน */
```

คอมเมนต์: ปิดงาน

**บรรทัด 90**

```ts
  @Post(':id/close')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/work-orders/:id/close (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 91–93**

```ts
  close(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน close รับ รหัส จาก URL
- บรรทัด 75: ยังไม่ได้ทำ (TODO)
- บรรทัด 76: ปิดฟังก์ชัน

**บรรทัด 95**

```ts
  /** ประวัติซ่อม */
```

คอมเมนต์: ประวัติซ่อม

**บรรทัด 96**

```ts
  @Get('history/:equipmentId')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/work-orders/history/:equipmentId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 97–99**

```ts
  history(@Param('equipmentId') equipmentId: string) {
    // TODO
  }
```

ฟังก์ชัน history รับ รหัสอุปกรณ์ จาก URL
- บรรทัด 81: ยังไม่ได้ทำ (TODO)
- บรรทัด 82: ปิดฟังก์ชัน

**บรรทัด 100**

```ts
}
```

ปิด class / รูปร่างข้อมูล
