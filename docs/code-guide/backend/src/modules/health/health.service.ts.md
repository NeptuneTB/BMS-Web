# `backend/src/modules/health/health.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/health/`](README.md) · ไฟล์จริง: [`backend/src/modules/health/health.service.ts`](../../../../../../backend/src/modules/health/health.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "การตรวจสุขภาพระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/health/health.controller.ts`](health.controller.ts.md)
- [`backend/src/modules/health/health.module.ts`](health.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** Health check (API / DB / Redis / Storage) */
```

คอมเมนต์: Health check (API / DB / Redis / Storage)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class HealthService {
```

เริ่มประกาศ class HealthService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** ตรวจทุกส่วน */
```

คอมเมนต์: ตรวจทุกส่วน

**บรรทัด 7–9**

```ts
  async check() {
    // TODO
  }
```

ฟังก์ชัน check (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** PostgreSQL */
```

คอมเมนต์: PostgreSQL

**บรรทัด 12–14**

```ts
  async checkDatabase() {
    // TODO
  }
```

ฟังก์ชัน checkDatabase (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** Redis */
```

คอมเมนต์: Redis

**บรรทัด 17–19**

```ts
  async checkRedis() {
    // TODO
  }
```

ฟังก์ชัน checkRedis (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** File Storage */
```

คอมเมนต์: File Storage

**บรรทัด 22–24**

```ts
  async checkStorage() {
    // TODO
  }
```

ฟังก์ชัน checkStorage (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 25**

```ts
}
```

ปิด class / รูปร่างข้อมูล
