# `backend/src/modules/inspection-templates/inspection-templates.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-templates/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-templates/inspection-templates.service.ts`](../../../../../../backend/src/modules/inspection-templates/inspection-templates.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "แม่แบบ Checklist" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-templates/inspection-templates.controller.ts`](inspection-templates.controller.ts.md)
- [`backend/src/modules/inspection-templates/inspection-templates.module.ts`](inspection-templates.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** แม่แบบ Checklist การตรวจ */
```

คอมเมนต์: แม่แบบ Checklist การตรวจ

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class InspectionTemplatesService {
```

เริ่มประกาศ class InspectionTemplatesService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 7–9**

```ts
  async findAll(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 12–14**

```ts
  async findOne(id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 17–19**

```ts
  async create(dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 22–24**

```ts
  async update(id: string, dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 27–29**

```ts
  async remove(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** เพิ่มหัวข้อ */
```

คอมเมนต์: เพิ่มหัวข้อ

**บรรทัด 32–34**

```ts
  async addItem(templateId: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน addItem รับ รหัสแม่แบบ, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** แก้หัวข้อ */
```

คอมเมนต์: แก้หัวข้อ

**บรรทัด 37–39**

```ts
  async updateItem(itemId: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน updateItem รับ รหัสหัวข้อ, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** ลบหัวข้อ */
```

คอมเมนต์: ลบหัวข้อ

**บรรทัด 42–44**

```ts
  async removeItem(itemId: string) {
    // TODO
  }
```

ฟังก์ชัน removeItem รับ รหัสหัวข้อ (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** เรียงลำดับหัวข้อ */
```

คอมเมนต์: เรียงลำดับหัวข้อ

**บรรทัด 47–49**

```ts
  async reorderItems(templateId: string, itemIds: string[]) {
    // TODO
  }
```

ฟังก์ชัน reorderItems รับ รหัสแม่แบบ, itemIds (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 51**

```ts
  /** ออกเวอร์ชันใหม่ (ผลตรวจเก่าอ้างเวอร์ชันเดิม) */
```

คอมเมนต์: ออกเวอร์ชันใหม่ (ผลตรวจเก่าอ้างเวอร์ชันเดิม)

**บรรทัด 52–54**

```ts
  async publishVersion(templateId: string) {
    // TODO
  }
```

ฟังก์ชัน publishVersion รับ รหัสแม่แบบ (ทำงานแบบรอผล)
- บรรทัด 53: ยังไม่ได้ทำ (TODO)
- บรรทัด 54: ปิดฟังก์ชัน

**บรรทัด 55**

```ts
}
```

ปิด class / รูปร่างข้อมูล
