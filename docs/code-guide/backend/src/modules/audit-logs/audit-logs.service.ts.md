# `backend/src/modules/audit-logs/audit-logs.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/audit-logs/`](README.md) · ไฟล์จริง: [`backend/src/modules/audit-logs/audit-logs.service.ts`](../../../../../../backend/src/modules/audit-logs/audit-logs.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "บันทึกการใช้งาน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/audit-logs/audit-logs.controller.ts`](audit-logs.controller.ts.md)
- [`backend/src/modules/audit-logs/audit-logs.module.ts`](audit-logs.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** Audit Log (อ่านอย่างเดียวจาก API) */
```

คอมเมนต์: Audit Log (อ่านอย่างเดียวจาก API)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class AuditLogsService {
```

เริ่มประกาศ class AuditLogsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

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
  /** บันทึก audit (ไม่เก็บ password / token) */
```

คอมเมนต์: บันทึก audit (ไม่เก็บ password / token)

**บรรทัด 32–34**

```ts
  async record(entry: unknown) {
    // TODO
  }
```

ฟังก์ชัน record รับ entry (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
}
```

ปิด class / รูปร่างข้อมูล
