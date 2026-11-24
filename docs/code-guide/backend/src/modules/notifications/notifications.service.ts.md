# `backend/src/modules/notifications/notifications.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notifications.service.ts`](../../../../../../backend/src/modules/notifications/notifications.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "การแจ้งเตือน (กระดิ่ง)" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notifications.controller.ts`](notifications.controller.ts.md)
- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** กระดิ่งแจ้งเตือน */
```

คอมเมนต์: กระดิ่งแจ้งเตือน

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class NotificationsService {
```

เริ่มประกาศ class NotificationsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** งานภายใน 30 วัน หรือเลยกำหนดแต่ยังไม่เสร็จ ตามขอบเขตที่เลือก */
```

คอมเมนต์: งานภายใน 30 วัน หรือเลยกำหนดแต่ยังไม่เสร็จ ตามขอบเขตที่เลือก

**บรรทัด 7–9**

```ts
  async list(filter: { deviceId?: string; cat?: string }) {
    // TODO
  }
```

ฟังก์ชัน list รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 10**

```ts
}
```

ปิด class / รูปร่างข้อมูล
