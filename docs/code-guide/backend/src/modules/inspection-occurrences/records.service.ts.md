# `backend/src/modules/inspection-occurrences/records.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/records.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/records.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานของ Request ตาม mockup (สร้าง แก้ คัดลอก เปลี่ยนสถานะ) — ยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](records.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** รายการ Request / ผลตรวจ */
```

คอมเมนต์: รายการ Request / ผลตรวจ

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class RecordsService {
```

เริ่มประกาศ class RecordsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** รายการ (กรองตามอุปกรณ์/หมวด/ผู้แจ้ง) เรียงตามวันที่ */
```

คอมเมนต์: รายการ (กรองตามอุปกรณ์/หมวด/ผู้แจ้ง) เรียงตามวันที่

**บรรทัด 7–9**

```ts
  async findAll(filter: unknown) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** รายการ 1 รายการ */
```

คอมเมนต์: รายการ 1 รายการ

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
  /** เลือกรายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (เปิดแผงรายละเอียดครั้งแรก) */
```

คอมเมนต์: เลือกรายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (เปิดแผงรายละเอียดครั้งแรก)

**บรรทัด 17–19**

```ts
  async pickNearest(deviceId: string) {
    // TODO
  }
```

ฟังก์ชัน pickNearest รับ รหัสอุปกรณ์ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** งานที่กำลังจะมาถึง (หน้า Home) */
```

คอมเมนต์: งานที่กำลังจะมาถึง (หน้า Home)

**บรรทัด 22–24**

```ts
  async upcoming(limit: number) {
    // TODO
  }
```

ฟังก์ชัน upcoming รับ limit (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** เพิ่ม Request */
```

คอมเมนต์: เพิ่ม Request

**บรรทัด 27–29**

```ts
  async create(dto: unknown, createdBy: string) {
    // TODO
  }
```

ฟังก์ชัน create รับ ข้อมูลที่ส่งมา, createdBy (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** แก้ไขรายการ (ทีละส่วน) */
```

คอมเมนต์: แก้ไขรายการ (ทีละส่วน)

**บรรทัด 32–34**

```ts
  async update(id: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** บันทึกส่วน request / servicePerson / customer / inspection */
```

คอมเมนต์: บันทึกส่วน request / servicePerson / customer / inspection

**บรรทัด 37–39**

```ts
  async updateSection(id: string, section: string, data: unknown) {
    // TODO
  }
```

ฟังก์ชัน updateSection รับ รหัส, ส่วนที่แก้, ข้อมูล (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** คัดลอกหัวข้อ Request เป็นรายการวันใหม่ */
```

คอมเมนต์: คัดลอกหัวข้อ Request เป็นรายการวันใหม่

**บรรทัด 42–44**

```ts
  async duplicate(id: string, date: string) {
    // TODO
  }
```

ฟังก์ชัน duplicate รับ รหัส, วันที่ (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** Mark as Completed — เฉพาะ Admin / Super Admin (ช่างต้องใช้ submit) */
```

คอมเมนต์: Mark as Completed — เฉพาะ Admin / Super Admin (ช่างต้องใช้ submit แทน)

**บรรทัด 47–49**

```ts
  async markCompleted(id: string) {
    // TODO
  }
```

ฟังก์ชัน markCompleted รับ รหัส (ทำงานแบบรอผล) — ยังไม่ได้ทำ (TODO)

**บรรทัด 51**

```ts
  /** ช่างส่งงาน: สถานะเป็น Pending Confirmation + บันทึก submittedAt + สร้างแจ้งเตือนให้ Admin (ผ่าน Outbox) */
```

คอมเมนต์: ช่างส่งงาน — เปลี่ยนสถานะเป็น รอการยืนยัน บันทึก submittedAt และสร้างแจ้งเตือนให้ Admin ผ่านกล่อง Outbox

**บรรทัด 52–54**

```ts
  async submit(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน submit รับ รหัส และผู้ที่ทำรายการ — ยังไม่ได้ทำ (TODO)

**บรรทัด 56**

```ts
  /** Admin ยืนยัน: Pending Confirmation -> Completed + บันทึก confirmedBy / confirmedAt */
```

คอมเมนต์: Admin ยืนยัน — จาก รอการยืนยัน เป็น เสร็จสิ้น และบันทึกผู้ยืนยัน/เวลา

**บรรทัด 57–59**

```ts
  async confirm(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน confirm รับ รหัส และผู้ที่ทำรายการ — ยังไม่ได้ทำ (TODO)

**บรรทัด 61**

```ts
  /** Admin ส่งกลับ: Pending Confirmation -> In Progress + ล้าง submittedAt */
```

คอมเมนต์: Admin ส่งกลับ — จาก รอการยืนยัน เป็น กำลังดำเนินการ และล้าง submittedAt (ส่งใหม่ = เริ่มนับเวลาใหม่)

**บรรทัด 62–64**

```ts
  async reject(id: string, note: string | undefined, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน reject รับ รหัส, หมายเหตุ (ไม่บังคับ) และผู้ที่ทำรายการ — ยังไม่ได้ทำ (TODO)

**บรรทัด 66**

```ts
  /** ยืนยันอัตโนมัติ: งานที่ submittedAt + autoConfirmHours <= ตอนนี้ -> Completed (confirmedBy = 'auto') — Worker เรียกเป็นระยะ */
```

คอมเมนต์: ยืนยันอัตโนมัติ — หางานที่ submittedAt + autoConfirmHours ถึงเวลาแล้ว เปลี่ยนเป็น เสร็จสิ้น (confirmedBy = 'auto') Worker เรียกเป็นระยะ

**บรรทัด 67–69**

```ts
  async autoConfirmDue(now: Date) {
    // TODO
  }
```

ฟังก์ชัน autoConfirmDue รับเวลาปัจจุบัน — ยังไม่ได้ทำ (TODO)

**บรรทัด 71**

```ts
  /** ลบรายการ + ไฟล์แนบ (Admin) */
```

คอมเมนต์: ลบรายการ + ไฟล์แนบ (Admin)

**บรรทัด 72–74**

```ts
  async remove(id: string) {
    // TODO
  }
```

ฟังก์ชัน remove รับ รหัส (ทำงานแบบรอผล)
- บรรทัด 53: ยังไม่ได้ทำ (TODO)
- บรรทัด 54: ปิดฟังก์ชัน

**บรรทัด 76**

```ts
  /** Export รายการ */
```

คอมเมนต์: Export รายการ

**บรรทัด 77–79**

```ts
  async exportRecord(id: string, format: string) {
    // TODO
  }
```

ฟังก์ชัน exportRecord รับ รหัส, รูปแบบไฟล์ (ทำงานแบบรอผล)
- บรรทัด 58: ยังไม่ได้ทำ (TODO)
- บรรทัด 59: ปิดฟังก์ชัน

**บรรทัด 80**

```ts
}
```

ปิด class / รูปร่างข้อมูล
