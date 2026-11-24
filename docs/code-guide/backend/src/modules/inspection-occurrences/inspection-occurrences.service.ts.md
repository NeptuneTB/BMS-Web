# `backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "รอบตรวจ / Request / ปฏิทิน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`](inspection-occurrences.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล */
```

คอมเมนต์: รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class InspectionOccurrencesService {
```

เริ่มประกาศ class InspectionOccurrencesService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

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
  /** มอบหมาย */
```

คอมเมนต์: มอบหมาย

**บรรทัด 32–34**

```ts
  async assign(id: string, userId: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน assign รับ รหัส, รหัสผู้ใช้, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** เริ่มตรวจ */
```

คอมเมนต์: เริ่มตรวจ

**บรรทัด 37–39**

```ts
  async start(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน start รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** บันทึก checklist / pass-fail-N/A / findings */
```

คอมเมนต์: บันทึก checklist / pass-fail-N/A / findings

**บรรทัด 42–44**

```ts
  async saveResult(id: string, dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน saveResult รับ รหัส, ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** ปิดรอบตรวจ */
```

คอมเมนต์: ปิดรอบตรวจ

**บรรทัด 47–49**

```ts
  async complete(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน complete รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 51**

```ts
  /** เลื่อนกำหนด */
```

คอมเมนต์: เลื่อนกำหนด

**บรรทัด 52–54**

```ts
  async reschedule(id: string, newDate: Date, reason: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน reschedule รับ รหัส, newDate, เหตุผล, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 53: ยังไม่ได้ทำ (TODO)
- บรรทัด 54: ปิดฟังก์ชัน

**บรรทัด 56**

```ts
  /** ข้ามรอบ */
```

คอมเมนต์: ข้ามรอบ

**บรรทัด 57–59**

```ts
  async skip(id: string, reason: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน skip รับ รหัส, เหตุผล, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 58: ยังไม่ได้ทำ (TODO)
- บรรทัด 59: ปิดฟังก์ชัน

**บรรทัด 61**

```ts
  /** ยกเลิกรอบ */
```

คอมเมนต์: ยกเลิกรอบ

**บรรทัด 62–64**

```ts
  async cancel(id: string, reason: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน cancel รับ รหัส, เหตุผล, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 66**

```ts
  /** สร้าง Work Order จาก finding */
```

คอมเมนต์: สร้าง Work Order จาก finding

**บรรทัด 67–69**

```ts
  async createWorkOrderFromFinding(id: string, findingId: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน createWorkOrderFromFinding รับ รหัส, findingId, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 68: ยังไม่ได้ทำ (TODO)
- บรรทัด 69: ปิดฟังก์ชัน

**บรรทัด 71**

```ts
  /** เปลี่ยนสถานะเป็น OVERDUE (เรียกจาก worker) */
```

คอมเมนต์: เปลี่ยนสถานะเป็น OVERDUE (เรียกจาก worker)

**บรรทัด 72–74**

```ts
  async markOverdue(now: Date) {
    // TODO
  }
```

ฟังก์ชัน markOverdue รับ now (ทำงานแบบรอผล)
- บรรทัด 73: ยังไม่ได้ทำ (TODO)
- บรรทัด 74: ปิดฟังก์ชัน

**บรรทัด 75**

```ts
}
```

ปิด class / รูปร่างข้อมูล
