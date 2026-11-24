# `backend/src/modules/attachments/attachments.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/attachments.service.ts`](../../../../../../backend/src/modules/attachments/attachments.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "ไฟล์แนบ (รูป/เอกสาร)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.controller.ts`](attachments.controller.ts.md)
- [`backend/src/modules/attachments/attachments.module.ts`](attachments.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** อัปโหลด / ดาวน์โหลด รูปและเอกสาร (Report) */
```

คอมเมนต์: อัปโหลด / ดาวน์โหลด รูปและเอกสาร (Report)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class AttachmentsService {
```

เริ่มประกาศ class AttachmentsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** รายการไฟล์แนบของรายการ */
```

คอมเมนต์: รายการไฟล์แนบของรายการ

**บรรทัด 7–9**

```ts
  async list(recordId: string, kind?: string) {
    // TODO
  }
```

ฟังก์ชัน list รับ รหัส Request, ชนิด (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** + Image / + File (ย่อรูปก่อนเก็บ) */
```

คอมเมนต์: + Image / + File (ย่อรูปก่อนเก็บ)

**บรรทัด 12–14**

```ts
  async upload(recordId: string, kind: string, file: unknown, uploadedBy: string) {
    // TODO
  }
```

ฟังก์ชัน upload รับ รหัส Request, ชนิด, ไฟล์, uploadedBy (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** อ่านไฟล์สำหรับ View / Open / Download */
```

คอมเมนต์: อ่านไฟล์สำหรับ View / Open / Download

**บรรทัด 17–19**

```ts
  async getFile(attachmentId: string) {
    // TODO
  }
```

ฟังก์ชัน getFile รับ รหัสไฟล์ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** ลบไฟล์แนบ */
```

คอมเมนต์: ลบไฟล์แนบ

**บรรทัด 22–24**

```ts
  async remove(recordId: string, attachmentId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส Request, รหัสไฟล์ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** ลบไฟล์ทั้งหมดของรายการ (ตอนลบรายการ) */
```

คอมเมนต์: ลบไฟล์ทั้งหมดของรายการ (ตอนลบรายการ)

**บรรทัด 27–29**

```ts
  async removeAllOfRecord(recordId: string) {
    // TODO
  }
```

ฟังก์ชัน removeAllOfRecord รับ รหัส Request (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** Download all images / files เป็น .zip */
```

คอมเมนต์: Download all images / files เป็น .zip

**บรรทัด 32–34**

```ts
  async zipAll(recordId: string, kind: string) {
    // TODO
  }
```

ฟังก์ชัน zipAll รับ รหัส Request, ชนิด (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** ย่อรูปให้ขนาดไม่เกินที่กำหนด */
```

คอมเมนต์: ย่อรูปให้ขนาดไม่เกินที่กำหนด

**บรรทัด 37–39**

```ts
  async downscaleImage(file: unknown) {
    // TODO
  }
```

ฟังก์ชัน downscaleImage รับ ไฟล์ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 40**

```ts
}
```

ปิด class / รูปร่างข้อมูล
