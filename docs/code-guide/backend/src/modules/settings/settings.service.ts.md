# `backend/src/modules/settings/settings.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/settings/`](README.md) · ไฟล์จริง: [`backend/src/modules/settings/settings.service.ts`](../../../../../../backend/src/modules/settings/settings.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "ค่าตั้งระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/settings/settings.controller.ts`](settings.controller.ts.md)
- [`backend/src/modules/settings/settings.module.ts`](settings.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** System Settings + Reference Data + Notification Rules */
```

คอมเมนต์: System Settings + Reference Data + Notification Rules

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class SettingsService {
```

เริ่มประกาศ class SettingsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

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
  /** อ่านค่าตั้ง */
```

คอมเมนต์: อ่านค่าตั้ง

**บรรทัด 32–34**

```ts
  async get(key: string) {
    // TODO
  }
```

ฟังก์ชัน get รับ ชื่อค่าตั้ง (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** เขียนค่าตั้ง */
```

คอมเมนต์: เขียนค่าตั้ง

**บรรทัด 37–39**

```ts
  async set(key: string, value: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน set รับ ชื่อค่าตั้ง, ค่า, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** กฎแจ้งเตือน (7/3/1 วันก่อน, วันครบ, เกินกำหนด) */
```

คอมเมนต์: กฎแจ้งเตือน (7/3/1 วันก่อน, วันครบ, เกินกำหนด)

**บรรทัด 42–44**

```ts
  async getNotificationRules() {
    // TODO
  }
```

ฟังก์ชัน getNotificationRules (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 45**

```ts
}
```

ปิด class / รูปร่างข้อมูล
