# `backend/src/modules/equipment/equipment.controller.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/equipment.controller.ts`](../../../../../../backend/src/modules/equipment/equipment.controller.ts)

## ไฟล์นี้ทำอะไร

ประตูรับคำขอจากหน้าเว็บของ "อุปกรณ์" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/equipment/dto/update-equipment.dto.ts`](dto/update-equipment.dto.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](equipment.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.module.ts`](equipment.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Body, Controller, Get, Param, Patch, Query

**บรรทัด 2**

```ts
import { EquipmentService } from './equipment.service.ts';
```

ดึง EquipmentService (ตัวทำงาน) มาใช้ — จากไฟล์ equipment.service.ts

**บรรทัด 3**

```ts
import { UpdateEquipmentDto } from './dto/update-equipment.dto.ts';
```

ดึง UpdateEquipmentDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ update-equipment.dto.ts

**บรรทัด 5**

```ts
/** อุปกรณ์และหมวด */
```

คอมเมนต์: อุปกรณ์และหมวด

**บรรทัด 6**

```ts
@Controller('equipment')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/equipment

**บรรทัด 7**

```ts
export class EquipmentController {
```

เริ่มประกาศ class EquipmentController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 8**

```ts
  constructor(private readonly service: EquipmentService) {}
```

ขอใช้ EquipmentService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 10**

```ts
  /** หมวดอุปกรณ์ */
```

คอมเมนต์: หมวดอุปกรณ์

**บรรทัด 11**

```ts
  @Get('categories')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/categories

**บรรทัด 12–14**

```ts
  getCategories() {
    // TODO
  }
```

ฟังก์ชัน getCategories
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** โครงฟอร์มตรวจสอบ */
```

คอมเมนต์: โครงฟอร์มตรวจสอบ

**บรรทัด 17**

```ts
  @Get('forms/:formType')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/forms/:formType (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 18–20**

```ts
  getInspectionForm(@Param('formType') formType: string) {
    // TODO
  }
```

ฟังก์ชัน getInspectionForm รับ ชนิดแบบฟอร์ม จาก URL
- บรรทัด 19: ยังไม่ได้ทำ (TODO)
- บรรทัด 20: ปิดฟังก์ชัน

**บรรทัด 22**

```ts
  /** รายการอุปกรณ์ (?cat=ups) */
```

คอมเมนต์: รายการอุปกรณ์ (?cat=ups)

**บรรทัด 23**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment

**บรรทัด 24–26**

```ts
  findAll(@Query('cat') cat?: string) {
    // TODO
  }
```

ฟังก์ชัน findAll
- บรรทัด 25: ยังไม่ได้ทำ (TODO)
- บรรทัด 26: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** อุปกรณ์ 1 ตัว */
```

คอมเมนต์: อุปกรณ์ 1 ตัว

**บรรทัด 29**

```ts
  @Get(':id')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 30–32**

```ts
  findOne(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส จาก URL
- บรรทัด 31: ยังไม่ได้ทำ (TODO)
- บรรทัด 32: ปิดฟังก์ชัน

**บรรทัด 34**

```ts
  /** ตัวเลือก Service */
```

คอมเมนต์: ตัวเลือก Service

**บรรทัด 35**

```ts
  @Get(':id/services')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/equipment/:id/services (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 36–38**

```ts
  getServiceOptions(@Param('id') id: string) {
    // TODO
  }
```

ฟังก์ชัน getServiceOptions รับ รหัส จาก URL
- บรรทัด 37: ยังไม่ได้ทำ (TODO)
- บรรทัด 38: ปิดฟังก์ชัน

**บรรทัด 40**

```ts
  /** แก้ไขรายละเอียดอุปกรณ์ */
```

คอมเมนต์: แก้ไขรายละเอียดอุปกรณ์

**บรรทัด 41**

```ts
  @Patch(':id')
```

ป้าย @Patch — ฟังก์ชันถัดไปรับคำขอชนิด PATCH (ขอแก้ข้อมูล) ที่ /api/v1/equipment/:id (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 42–44**

```ts
  update(@Param('id') id: string, @Body() dto: UpdateEquipmentDto) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส จาก URL, ข้อมูลที่หน้าเว็บส่งมาในคำขอ
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 45**

```ts
}
```

ปิด class / รูปร่างข้อมูล
