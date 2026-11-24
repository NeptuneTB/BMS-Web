# `backend/src/modules/work-orders/work-orders.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/work-orders.service.ts`](../../../../../../backend/src/modules/work-orders/work-orders.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "งานซ่อม (Work Order)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/work-orders/work-orders.controller.ts`](work-orders.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.module.ts`](work-orders.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** แจ้งซ่อม / Work Order / มอบหมาย / ติดตามสถานะ */
```

คอมเมนต์: แจ้งซ่อม / Work Order / มอบหมาย / ติดตามสถานะ

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class WorkOrdersService {
```

เริ่มประกาศ class WorkOrdersService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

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
  /** เปลี่ยนสถานะตาม workflow */
```

คอมเมนต์: เปลี่ยนสถานะตาม workflow

**บรรทัด 32–34**

```ts
  async changeStatus(id: string, to: string, note: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน changeStatus รับ รหัส, สถานะใหม่, หมายเหตุ, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** มอบหมาย */
```

คอมเมนต์: มอบหมาย

**บรรทัด 37–39**

```ts
  async assign(id: string, userId: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน assign รับ รหัส, รหัสผู้ใช้, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** เพิ่ม task */
```

คอมเมนต์: เพิ่ม task

**บรรทัด 42–44**

```ts
  async addTask(id: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน addTask รับ รหัส, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** แก้ task */
```

คอมเมนต์: แก้ task

**บรรทัด 47–49**

```ts
  async updateTask(taskId: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน updateTask รับ รหัสงานย่อย, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 51**

```ts
  /** บันทึกการซ่อม */
```

คอมเมนต์: บันทึกการซ่อม

**บรรทัด 52–54**

```ts
  async addRepairNote(id: string, note: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน addRepairNote รับ รหัส, หมายเหตุ, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 53: ยังไม่ได้ทำ (TODO)
- บรรทัด 54: ปิดฟังก์ชัน

**บรรทัด 56**

```ts
  /** ตรวจรับงาน */
```

คอมเมนต์: ตรวจรับงาน

**บรรทัด 57–59**

```ts
  async verify(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน verify รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 58: ยังไม่ได้ทำ (TODO)
- บรรทัด 59: ปิดฟังก์ชัน

**บรรทัด 61**

```ts
  /** ปิดงาน */
```

คอมเมนต์: ปิดงาน

**บรรทัด 62–64**

```ts
  async close(id: string, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน close รับ รหัส, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 63: ยังไม่ได้ทำ (TODO)
- บรรทัด 64: ปิดฟังก์ชัน

**บรรทัด 66**

```ts
  /** ประวัติการซ่อมของอุปกรณ์ */
```

คอมเมนต์: ประวัติการซ่อมของอุปกรณ์

**บรรทัด 67–69**

```ts
  async history(equipmentId: string) {
    // TODO
  }
```

ฟังก์ชัน history รับ รหัสอุปกรณ์ (ทำงานแบบรอผล)
- บรรทัด 68: ยังไม่ได้ทำ (TODO)
- บรรทัด 69: ปิดฟังก์ชัน

**บรรทัด 70**

```ts
}
```

ปิด class / รูปร่างข้อมูล
