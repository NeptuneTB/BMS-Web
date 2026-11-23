# `backend/src/modules/inspection-occurrences/records.repository.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.repository.ts`](../../../../../../../backend/src/modules/inspection-occurrences/records.repository.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวติดต่อฐานข้อมูลของ Request — ยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 12**

```ts
/** อ่าน/เขียน รายการ Request / ผลตรวจ ผ่าน Prisma */
```

คอมเมนต์: อ่าน/เขียน รายการ Request / ผลตรวจ ผ่าน Prisma

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 14**

```ts
export class RecordsRepository {
```

เริ่มประกาศ class RecordsRepository (ตัวติดต่อฐานข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 15**

```ts
  /** ค้นรายการ */
```

คอมเมนต์: ค้นรายการ

**บรรทัด 16–18**

```ts
  async findMany(filter: unknown) {
    // TODO
  }
```

ฟังก์ชัน findMany รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 20**

```ts
  /** ค้นจาก id */
```

คอมเมนต์: ค้นจาก id

**บรรทัด 21–23**

```ts
  async findById(id: string) {
    // TODO
  }
```

ฟังก์ชัน findById รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 25**

```ts
  /** สร้าง */
```

คอมเมนต์: สร้าง

**บรรทัด 26–28**

```ts
  async create(data: unknown) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูล (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
  /** แก้ไข */
```

คอมเมนต์: แก้ไข

**บรรทัด 31–33**

```ts
  async update(id: string, data: unknown) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูล (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
  /** ลบ */
```

คอมเมนต์: ลบ

**บรรทัด 36–38**

```ts
  async delete(id: string) {
    // TODO
  }
```

ฟังก์ชัน delete รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 39**

```ts
}
```

ปิด class / รูปร่างข้อมูล
