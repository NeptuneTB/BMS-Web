# `backend/src/modules/attachments/attachments.controller.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/attachments/attachments.controller.ts`](../../../../../../../backend/src/modules/attachments/attachments.controller.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประตูรับคำขอจากหน้าเว็บของ "ไฟล์แนบ (รูป/เอกสาร)" — กำหนดว่า URL ไหน (GET / POST / PATCH / DELETE) จะเรียกฟังก์ชันอะไร แล้วส่งงานต่อให้ service ทำจริง ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Controller, Delete, Get, Param, Post, Query

**บรรทัด 16**

```ts
import { AttachmentsService } from './attachments.service.ts';
```

ดึง AttachmentsService (ตัวทำงาน) มาใช้ — จากไฟล์ attachments.service.ts

**บรรทัด 18**

```ts
/** ไฟล์แนบของรายการ */
```

คอมเมนต์: ไฟล์แนบของรายการ

**บรรทัด 19**

```ts
@Controller('records/:recordId/attachments')
```

ป้าย @Controller — ทุก URL ของตัวรับคำขอนี้ขึ้นต้นด้วย /api/v1/records/:recordId/attachments

**บรรทัด 20**

```ts
export class AttachmentsController {
```

เริ่มประกาศ class AttachmentsController (ตัวรับคำขอ) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 21**

```ts
  constructor(private readonly service: AttachmentsService) {}
```

ขอใช้ AttachmentsService (ตัวทำงาน) เก็บไว้ในชื่อ service — NestJS ส่งมาให้เองอัตโนมัติ

**บรรทัด 23**

```ts
  /** รายการไฟล์แนบ */
```

คอมเมนต์: รายการไฟล์แนบ

**บรรทัด 24**

```ts
  @Get()
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:recordId/attachments (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 25–27**

```ts
  list(@Param('recordId') recordId: string, @Query('kind') kind?: string) {
    // TODO
  }
```

ฟังก์ชัน list รับ รหัส Request จาก URL
- บรรทัด 12: ยังไม่ได้ทำ (TODO)
- บรรทัด 13: ปิดฟังก์ชัน

**บรรทัด 29**

```ts
  /** อัปโหลด (kind = image | file) */
```

คอมเมนต์: อัปโหลด (kind = image | file)

**บรรทัด 30**

```ts
  @Post(':kind')
```

ป้าย @Post — ฟังก์ชันถัดไปรับคำขอชนิด POST (ขอสร้าง/สั่งทำ) ที่ /api/v1/records/:recordId/attachments/:kind (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 31–33**

```ts
  upload(@Param('recordId') recordId: string, @Param('kind') kind: string) {
    // TODO
  }
```

ฟังก์ชัน upload รับ รหัส Request จาก URL, ชนิด จาก URL
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
  /** Download all เป็น .zip */
```

คอมเมนต์: Download all เป็น .zip

**บรรทัด 36**

```ts
  @Get('zip/:kind')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:recordId/attachments/zip/:kind (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 37–39**

```ts
  zipAll(@Param('recordId') recordId: string, @Param('kind') kind: string) {
    // TODO
  }
```

ฟังก์ชัน zipAll รับ รหัส Request จาก URL, ชนิด จาก URL
- บรรทัด 24: ยังไม่ได้ทำ (TODO)
- บรรทัด 25: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** View / Open / Download */
```

คอมเมนต์: View / Open / Download

**บรรทัด 42**

```ts
  @Get(':attachmentId')
```

ป้าย @Get — ฟังก์ชันถัดไปรับคำขอชนิด GET (ขอดูข้อมูล) ที่ /api/v1/records/:recordId/attachments/:attachmentId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 43–45**

```ts
  download(@Param('attachmentId') attachmentId: string) {
    // TODO
  }
```

ฟังก์ชัน download รับ รหัสไฟล์ จาก URL
- บรรทัด 30: ยังไม่ได้ทำ (TODO)
- บรรทัด 31: ปิดฟังก์ชัน

**บรรทัด 47**

```ts
  /** ลบไฟล์แนบ */
```

คอมเมนต์: ลบไฟล์แนบ

**บรรทัด 48**

```ts
  @Delete(':attachmentId')
```

ป้าย @Delete — ฟังก์ชันถัดไปรับคำขอชนิด DELETE (ขอลบ) ที่ /api/v1/records/:recordId/attachments/:attachmentId (ส่วนที่ขึ้นต้นด้วย : คือค่าที่เปลี่ยนได้ เช่น รหัส)

**บรรทัด 49–51**

```ts
  remove(@Param('recordId') recordId: string, @Param('attachmentId') attachmentId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส Request จาก URL, รหัสไฟล์ จาก URL
- บรรทัด 36: ยังไม่ได้ทำ (TODO)
- บรรทัด 37: ปิดฟังก์ชัน

**บรรทัด 52**

```ts
}
```

ปิด class / รูปร่างข้อมูล
