# `backend/src/modules/seed/seed.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/seed/`](README.md) · ไฟล์จริง: [`backend/src/modules/seed/seed.service.ts`](../../../../../../backend/src/modules/seed/seed.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "ข้อมูลตั้งต้น" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/seed/seed.controller.ts`](seed.controller.ts.md)
- [`backend/src/modules/seed/seed.module.ts`](seed.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** สร้างข้อมูลตัวอย่าง (Reset demo data) */
```

คอมเมนต์: สร้างข้อมูลตัวอย่าง (Reset demo data)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class SeedService {
```

เริ่มประกาศ class SeedService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** สร้างบัญชี / อุปกรณ์ / รายการตัวอย่าง อิงเดือนปัจจุบัน */
```

คอมเมนต์: สร้างบัญชี / อุปกรณ์ / รายการตัวอย่าง อิงเดือนปัจจุบัน

**บรรทัด 7–9**

```ts
  async buildSeed() {
    // TODO
  }
```

ฟังก์ชัน buildSeed (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** สร้างผลตรวจสมมติของฟอร์มไฟฟ้า */
```

คอมเมนต์: สร้างผลตรวจสมมติของฟอร์มไฟฟ้า

**บรรทัด 12–14**

```ts
  seedInspection(form: unknown[], done: boolean) {
    // TODO
  }
```

ฟังก์ชัน seedInspection รับ form, done
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** สร้างลายเซ็นสมมติ (SVG) จากชื่อ */
```

คอมเมนต์: สร้างลายเซ็นสมมติ (SVG) จากชื่อ

**บรรทัด 17–19**

```ts
  signatureSvg(name: string) {
    // TODO
  }
```

ฟังก์ชัน signatureSvg รับ name
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** ล้างข้อมูลแล้ว seed ใหม่ (เฉพาะ Admin ระดับ 1) */
```

คอมเมนต์: ล้างข้อมูลแล้ว seed ใหม่ (เฉพาะ Admin ระดับ 1)

**บรรทัด 22–24**

```ts
  async resetDemo() {
    // TODO
  }
```

ฟังก์ชัน resetDemo (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 25**

```ts
}
```

ปิด class / รูปร่างข้อมูล
