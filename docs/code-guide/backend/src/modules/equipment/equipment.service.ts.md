# `backend/src/modules/equipment/equipment.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/equipment.service.ts`](../../../../../../backend/src/modules/equipment/equipment.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "อุปกรณ์" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.controller.ts`](equipment.controller.ts.md)
- [`backend/src/modules/equipment/equipment.module.ts`](equipment.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** ข้อมูลอุปกรณ์ + ฟอร์มตรวจสอบ */
```

คอมเมนต์: ข้อมูลอุปกรณ์ + ฟอร์มตรวจสอบ

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class EquipmentService {
```

เริ่มประกาศ class EquipmentService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** รายการอุปกรณ์ (กรองตามหมวดได้) */
```

คอมเมนต์: รายการอุปกรณ์ (กรองตามหมวดได้)

**บรรทัด 7–9**

```ts
  async findAll(cat?: string) {
    // TODO
  }
```

ฟังก์ชัน findAll รับ หมวด (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** ข้อมูลอุปกรณ์ 1 ตัว (รวมค่าที่แก้ไขแล้ว) */
```

คอมเมนต์: ข้อมูลอุปกรณ์ 1 ตัว (รวมค่าที่แก้ไขแล้ว)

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
  /** แก้ไข Model / S/N / Location */
```

คอมเมนต์: แก้ไข Model / S/N / Location

**บรรทัด 17–19**

```ts
  async update(id: string, dto: unknown) {
    // TODO
  }
```

ฟังก์ชัน update รับ รหัส, ข้อมูลที่ส่งมา (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** รายการหมวดอุปกรณ์ */
```

คอมเมนต์: รายการหมวดอุปกรณ์

**บรรทัด 22–24**

```ts
  getCategories() {
    // TODO
  }
```

ฟังก์ชัน getCategories
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** โครงฟอร์มตรวจสอบตามชนิด (trafo / mdb / hv) */
```

คอมเมนต์: โครงฟอร์มตรวจสอบตามชนิด (trafo / mdb / hv)

**บรรทัด 27–29**

```ts
  getInspectionForm(formType: string) {
    // TODO
  }
```

ฟังก์ชัน getInspectionForm รับ ชนิดแบบฟอร์ม
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** ตัวเลือก Service ของอุปกรณ์ (SERVICE_BY_DEVICE) */
```

คอมเมนต์: ตัวเลือก Service ของอุปกรณ์ (SERVICE_BY_DEVICE)

**บรรทัด 32–34**

```ts
  getServiceOptions(equipmentId: string) {
    // TODO
  }
```

ฟังก์ชัน getServiceOptions รับ รหัสอุปกรณ์
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
}
```

ปิด class / รูปร่างข้อมูล
