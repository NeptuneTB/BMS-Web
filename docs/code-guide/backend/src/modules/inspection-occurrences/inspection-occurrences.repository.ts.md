# `backend/src/modules/inspection-occurrences/inspection-occurrences.repository.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.repository.ts`](../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.repository.ts)

## ไฟล์นี้ทำอะไร

ตัวติดต่อฐานข้อมูลของ "รอบตรวจ / Request / ปฏิทิน" — รวมคำสั่งอ่าน/เพิ่ม/แก้/ลบข้อมูลในตาราง ให้ service เรียกใช้ ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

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
/** อ่าน/เขียน รอบตรวจ ผ่าน Prisma */
```

คอมเมนต์: อ่าน/เขียน รอบตรวจ ผ่าน Prisma

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class InspectionOccurrencesRepository {
```

เริ่มประกาศ class InspectionOccurrencesRepository (ตัวติดต่อฐานข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** ค้นรายการ + pagination */
```

คอมเมนต์: ค้นรายการ + pagination

**บรรทัด 7–9**

```ts
  async findMany(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน findMany รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** ค้นจาก id */
```

คอมเมนต์: ค้นจาก id

**บรรทัด 12–14**

```ts
  async findById(id: string) {
    // TODO
  }
```

ฟังก์ชัน findById รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 17–19**

```ts
  async create(data: unknown) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูล (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 22–24**

```ts
  async update(id: string, data: unknown) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูล (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** ลบ (soft delete ถ้าต้องเก็บประวัติ) */
```

คอมเมนต์: ลบ (soft delete ถ้าต้องเก็บประวัติ)

**บรรทัด 27–29**

```ts
  async delete(id: string) {
    // TODO
  }
```

ฟังก์ชัน delete รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** สร้างรอบตรวจแบบ idempotent (unique planId + scheduledAt) */
```

คอมเมนต์: สร้างรอบตรวจแบบ idempotent (unique planId + scheduledAt)

**บรรทัด 32–34**

```ts
  async upsertGenerated(planId: string, scheduledAt: Date) {
    // TODO
  }
```

ฟังก์ชัน upsertGenerated รับ รหัสแผน, scheduledAt (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
}
```

ปิด class / รูปร่างข้อมูล
