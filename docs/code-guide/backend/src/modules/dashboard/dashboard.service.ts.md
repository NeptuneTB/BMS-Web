# `backend/src/modules/dashboard/dashboard.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/dashboard/`](README.md) · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.service.ts`](../../../../../../backend/src/modules/dashboard/dashboard.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "หน้าสรุปตัวเลข (Dashboard)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.controller.ts`](dashboard.controller.ts.md)
- [`backend/src/modules/dashboard/dashboard.module.ts`](dashboard.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** ข้อมูล Dashboard */
```

คอมเมนต์: ข้อมูล Dashboard

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class DashboardService {
```

เริ่มประกาศ class DashboardService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** ตัวเลขสรุป: อุปกรณ์ / ครบกำหนด / เกินกำหนด / งานซ่อมค้าง */
```

คอมเมนต์: ตัวเลขสรุป: อุปกรณ์ / ครบกำหนด / เกินกำหนด / งานซ่อมค้าง

**บรรทัด 7–9**

```ts
  async summary(scope: unknown) {
    // TODO
  }
```

ฟังก์ชัน summary รับ scope (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** ผลงานแยกตามอาคาร / ทีม / ประเภทอุปกรณ์ */
```

คอมเมนต์: ผลงานแยกตามอาคาร / ทีม / ประเภทอุปกรณ์

**บรรทัด 12–14**

```ts
  async performanceBy(dimension: string, scope: unknown) {
    // TODO
  }
```

ฟังก์ชัน performanceBy รับ มิติที่แยกดู, scope (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** แนวโน้มรายเดือน */
```

คอมเมนต์: แนวโน้มรายเดือน

**บรรทัด 17–19**

```ts
  async trend(metric: string, from: string, to: string) {
    // TODO
  }
```

ฟังก์ชัน trend รับ ตัวชี้วัด, ตั้งแต่, สถานะใหม่ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 20**

```ts
}
```

ปิด class / รูปร่างข้อมูล
