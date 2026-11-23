# `backend/src/modules/health/health.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/health/health.service.ts`](../../../../../../../backend/src/modules/health/health.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานหลักของ "การตรวจสุขภาพระบบ" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 15**

```ts
/** Health check (API / DB / Redis / Storage) */
```

คอมเมนต์: Health check (API / DB / Redis / Storage)

**บรรทัด 16**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 17**

```ts
export class HealthService {
```

เริ่มประกาศ class HealthService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  /** ตรวจทุกส่วน */
```

คอมเมนต์: ตรวจทุกส่วน

**บรรทัด 19–21**

```ts
  async check() {
    // TODO
  }
```

ฟังก์ชัน check (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 23**

```ts
  /** PostgreSQL */
```

คอมเมนต์: PostgreSQL

**บรรทัด 24–26**

```ts
  async checkDatabase() {
    // TODO
  }
```

ฟังก์ชัน checkDatabase (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** Redis */
```

คอมเมนต์: Redis

**บรรทัด 29–31**

```ts
  async checkRedis() {
    // TODO
  }
```

ฟังก์ชัน checkRedis (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
  /** File Storage */
```

คอมเมนต์: File Storage

**บรรทัด 34–36**

```ts
  async checkStorage() {
    // TODO
  }
```

ฟังก์ชัน checkStorage (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 37**

```ts
}
```

ปิด class / รูปร่างข้อมูล
