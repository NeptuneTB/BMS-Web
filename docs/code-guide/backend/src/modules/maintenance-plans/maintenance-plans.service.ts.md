# `backend/src/modules/maintenance-plans/maintenance-plans.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/maintenance-plans/`](README.md) · ไฟล์จริง: [`backend/src/modules/maintenance-plans/maintenance-plans.service.ts`](../../../../../../backend/src/modules/maintenance-plans/maintenance-plans.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "แผนบำรุงรักษา" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/maintenance-plans/maintenance-plans.controller.ts`](maintenance-plans.controller.ts.md)
- [`backend/src/modules/maintenance-plans/maintenance-plans.module.ts`](maintenance-plans.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence) */
```

คอมเมนต์: แผนบำรุงรักษาเชิงป้องกัน (Plan แยกจาก Occurrence)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class MaintenancePlansService {
```

เริ่มประกาศ class MaintenancePlansService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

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
  /** เปิดใช้แผน */
```

คอมเมนต์: เปิดใช้แผน

**บรรทัด 32–34**

```ts
  async activate(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน activate รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** ระงับแผน */
```

คอมเมนต์: ระงับแผน

**บรรทัด 37–39**

```ts
  async suspend(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน suspend รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** คำนวณรอบตรวจล่วงหน้า (ไม่บันทึก) */
```

คอมเมนต์: คำนวณรอบตรวจล่วงหน้า (ไม่บันทึก)

**บรรทัด 42–44**

```ts
  async previewOccurrences(id: string, until: Date) {
    // TODO
  }
```

ฟังก์ชัน previewOccurrences รับ รหัส, ถึงวันที่ (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** คำนวณวันถัดไปตาม recurrence + basis */
```

คอมเมนต์: คำนวณวันถัดไปตาม recurrence + basis

**บรรทัด 47–49**

```ts
  computeNextDate(plan: unknown, from: Date) {
    // TODO
  }
```

ฟังก์ชัน computeNextDate รับ plan, ตั้งแต่
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 50**

```ts
}
```

ปิด class / รูปร่างข้อมูล
