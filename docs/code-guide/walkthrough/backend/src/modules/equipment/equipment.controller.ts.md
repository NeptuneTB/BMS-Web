# `backend/src/modules/equipment/equipment.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/equipment/equipment.controller.ts`](../../../../../../../backend/src/modules/equipment/equipment.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "อุปกรณ์" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Param, Patch, Query

**บรรทัด 17**

```ts
import { EquipmentService } from './equipment.service.ts';
```

ดึง EquipmentService (ตัวทำงาน) มาใช้ — จากไฟล์ equipment.service.ts

**บรรทัด 18**

```ts
import { UpdateEquipmentDto } from './dto/update-equipment.dto.ts';
```

ดึง UpdateEquipmentDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-equipment.dto.ts

**บรรทัด 20**

```ts
/** อุปกรณ์และหมวด */
```

คอมเมนต์: อุปกรณ์และหมวด

**บรรทัด 21**

```ts
@Controller('equipment')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/equipment

**บรรทัด 22**

```ts
export class EquipmentController {
```

เริ่มประกาศ class EquipmentController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 23**

```ts
  constructor(private readonly service: EquipmentService) {}
```

ขอใช้ EquipmentService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 25**

```ts
  /** หมวดอุปกรณ์ */
```

คอมเมนต์: หมวดอุปกรณ์

**บรรทัด 26**

```ts
  @Get('categories')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/categories

**บรรทัด 27–29**

```ts
  getCategories() {
    // TODO
  }
```

ฟังก์ชัน getCategories
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** โครงฟอร์มตรวจสอบ */
```

คอมเมนต์: โครงฟอร์มตรวจสอบ

**บรรทัด 32**

```ts
  @Get('forms/:formType')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/forms/:formType (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 33–35**

```ts
  getInspectionForm(@Param('formType') formType: string) {
    // TODO
  }
```

ฟังก์ชัน getInspectionForm รับ ชนิดแบบฟอร์ม จาก URL
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 37**

```ts
  /** รายการอุปกรณ์ (?cat=ups) */
```

คอมเมนต์: รายการอุปกรณ์ (?cat=ups)

**บรรทัด 38**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment

**บรรทัด 39–41**

```ts
  findAll(@Query('cat') cat?: string) {
    // TODO
  }
```

ฟังก์ชัน findAll
- บรรทัด 25: ยังไม่ได้ทำ (TODO)
- บรรทัด 26: ปิดฟังก์ชัน

**บรรทัด 43**

```ts
  /** อุปกรณ์ 1 ตัว */
```

คอมเมนต์: อุปกรณ์ 1 ตัว

**บรรทัด 44**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 45–47**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 31: ยังไม่ได้ทำ (TODO)
- บรรทัด 32: ปิดฟังก์ชัน

**บรรทัด 49**

```ts
  /** ตัวเลือก Service */
```

คอมเมนต์: ตัวเลือก Service

**บรรทัด 50**

```ts
  @Get(':id/services')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/:id/services (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 51–53**

```ts
  getServiceOptions(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน getServiceOptions รับ รหัส จาก URL
- บรรทัด 37: ยังไม่ได้ทำ (TODO)
- บรรทัด 38: ปิดฟังก์ชัน

**บรรทัด 55**

```ts
  /** แก้ไขรายละเอียดอุปกรณ์ */
```

คอมเมนต์: แก้ไขรายละเอียดอุปกรณ์

**บรรทัด 56**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/equipment/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 57–59**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateEquipmentDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 60**

```ts
}
```

ปิด class / รูปร่างข้อมูล
