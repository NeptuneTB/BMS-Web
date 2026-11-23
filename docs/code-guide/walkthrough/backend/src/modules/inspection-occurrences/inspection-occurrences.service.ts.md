# `backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`](../../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานหลักของ "รอบตรวจ / Request / ปฏิทิน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 15**

```ts
/** รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล */
```

คอมเมนต์: รอบตรวจที่ระบบสร้าง + มอบหมาย + บันทึกผล

**บรรทัด 16**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 17**

```ts
export class InspectionOccurrencesService {
```

เริ่มประกาศ class InspectionOccurrencesService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  /** รายการ */
```

คอมเมนต์: รายการ

**บรรทัด 19–21**

```ts
  async findAll(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 23**

```ts
  /** รายละเอียด */
```

คอมเมนต์: รายละเอียด

**บรรทัด 24–26**

```ts
  async findOne(id: string) {
    // TODO
  }
```

ฟังก์ชัน findOne รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 29–31**

```ts
  async create(dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 34–36**

```ts
  async update(id: string, dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 38**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 39–41**

```ts
  async remove(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 43**

```ts
  /** มอบหมาย */
```

คอมเมนต์: มอบหมาย

**บรรทัด 44–46**

```ts
  async assign(id: string, userId: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน assign รับ รหัส, รหัสผู้ใช้, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** เริ่มตรวจ */
```

คอมเมนต์: เริ่มตรวจ

**บรรทัด 49–51**

```ts
  async start(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน start รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
  /** บันทึก checklist / pass-fail-N/A / findings */
```

คอมเมนต์: บันทึก checklist / pass-fail-N/A / findings

**บรรทัด 54–56**

```ts
  async saveResult(id: string, dto: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน saveResult รับ รหัส, ข้อมูลที่ส่งมา, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 58**

```ts
  /** ปิดรอบตรวจ */
```

คอมเมนต์: ปิดรอบตรวจ

**บรรทัด 59–61**

```ts
  async complete(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน complete รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 63**

```ts
  /** เลื่อนกำหนด */
```

คอมเมนต์: เลื่อนกำหนด

**บรรทัด 64–66**

```ts
  async reschedule(id: string, newDate: Date, reason: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน reschedule รับ รหัส, newDate, เหตุผล, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 53: ยังไม่ได้ทำ (TODO)
- บรรทัด 54: ปิดฟังก์ชัน

**บรรทัด 68**

```ts
  /** ข้ามรอบ */
```

คอมเมนต์: ข้ามรอบ

**บรรทัด 69–71**

```ts
  async skip(id: string, reason: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน skip รับ รหัส, เหตุผล, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 58: ยังไม่ได้ทำ (TODO)
- บรรทัด 59: ปิดฟังก์ชัน

**บรรทัด 73**

```ts
  /** ยกเลิกรอบ */
```

คอมเมนต์: ยกเลิกรอบ

**บรรทัด 74–76**

```ts
  async cancel(id: string, reason: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน cancel รับ รหัส, เหตุผล, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 78**

```ts
  /** สร้าง Work Order จาก finding */
```

คอมเมนต์: สร้าง Work Order จาก finding

**บรรทัด 79–81**

```ts
  async createWorkOrderFromFinding(id: string, findingId: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน createWorkOrderFromFinding รับ รหัส, findingId, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 68: ยังไม่ได้ทำ (TODO)
- บรรทัด 69: ปิดฟังก์ชัน

**บรรทัด 83**

```ts
  /** เปลี่ยนสถานะเป็น OVERDUE (เรียกจาก worker) */
```

คอมเมนต์: เปลี่ยนสถานะเป็น OVERDUE (เรียกจาก worker)

**บรรทัด 84–86**

```ts
  async markOverdue(now: Date) {
    // TODO
  }
```

ฟังก์ชัน markOverdue รับ now (ทำงานแบบรอผล)
- บรรทัด 73: ยังไม่ได้ทำ (TODO)
- บรรทัด 74: ปิดฟังก์ชัน

**บรรทัด 87**

```ts
}
```

ปิด class / รูปร่างข้อมูล
