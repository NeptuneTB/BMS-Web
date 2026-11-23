# `backend/src/modules/attachments/attachments.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/attachments/attachments.service.ts`](../../../../../../../backend/src/modules/attachments/attachments.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานหลักของ "ไฟล์แนบ (รูป/เอกสาร)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 15**

```ts
/** อัปโหลด / ดาวน์โหลด รูปและเอกสาร (Report) */
```

คอมเมนต์: อัปโหลด / ดาวน์โหลด รูปและเอกสาร (Report)

**บรรทัด 16**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 17**

```ts
export class AttachmentsService {
```

เริ่มประกาศ class AttachmentsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  /** รายการไฟล์แนบของรายการ */
```

คอมเมนต์: รายการไฟล์แนบของรายการ

**บรรทัด 19–21**

```ts
  async list(recordId: string, kind?: string) {
    // TODO
  }
```

ฟังก์ชัน list รับ รหัส Request, ชนิด (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 23**

```ts
  /** + Image / + File (ย่อรูปก่อนเก็บ) */
```

คอมเมนต์: + Image / + File (ย่อรูปก่อนเก็บ)

**บรรทัด 24–26**

```ts
  async upload(recordId: string, kind: string, file: unknown, uploadedBy: string) {
    // TODO
  }
```

ฟังก์ชัน upload รับ รหัส Request, ชนิด, ไฟล์, uploadedBy (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** อ่านไฟล์สำหรับ View / Open / Download */
```

คอมเมนต์: อ่านไฟล์สำหรับ View / Open / Download

**บรรทัด 29–31**

```ts
  async getFile(attachmentId: string) {
    // TODO
  }
```

ฟังก์ชัน getFile รับ รหัสไฟล์ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
  /** ลบไฟล์แนบ */
```

คอมเมนต์: ลบไฟล์แนบ

**บรรทัด 34–36**

```ts
  async remove(recordId: string, attachmentId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส Request, รหัสไฟล์ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 38**

```ts
  /** ลบไฟล์ทั้งหมดของรายการ (ตอนลบรายการ) */
```

คอมเมนต์: ลบไฟล์ทั้งหมดของรายการ (ตอนลบรายการ)

**บรรทัด 39–41**

```ts
  async removeAllOfRecord(recordId: string) {
    // TODO
  }
```

ฟังก์ชัน removeAllOfRecord รับ รหัส Request (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 43**

```ts
  /** Download all images / files เป็น .zip */
```

คอมเมนต์: Download all images / files เป็น .zip

**บรรทัด 44–46**

```ts
  async zipAll(recordId: string, kind: string) {
    // TODO
  }
```

ฟังก์ชัน zipAll รับ รหัส Request, ชนิด (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** ย่อรูปให้ขนาดไม่เกินที่กำหนด */
```

คอมเมนต์: ย่อรูปให้ขนาดไม่เกินที่กำหนด

**บรรทัด 49–51**

```ts
  async downscaleImage(file: unknown) {
    // TODO
  }
```

ฟังก์ชัน downscaleImage รับ ไฟล์ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 52**

```ts
}
```

ปิด class / รูปร่างข้อมูล
