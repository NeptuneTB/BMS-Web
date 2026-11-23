# `backend/src/database/prisma.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/database/prisma.service.ts`](../../../../../../backend/src/database/prisma.service.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ตัวเชื่อมฐานข้อมูล PostgreSQL กลาง — ทุก repository จะอ่าน/เขียนฐานข้อมูลผ่านตัวนี้ ยังไม่ได้ทำ (ต้องสร้าง schema ก่อน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 13**

```ts
/** Prisma Client (เชื่อม PostgreSQL) — ติดตั้ง @prisma/client แล้วค่อย extends PrismaClient */
```

คอมเมนต์: ติดตั้ง Prisma Client แล้วค่อยต่อยอด

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 15**

```ts
export class PrismaService {
```

ประกาศ class PrismaService

**บรรทัด 16–19**

```ts
  /** เชื่อมต่อฐานข้อมูลตอนเริ่ม */
  async onModuleInit() {
    // TODO
  }
```

onModuleInit — NestJS เรียกเองตอนเริ่ม: เชื่อมฐานข้อมูล (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** ปิดการเชื่อมต่อ */
  async onModuleDestroy() {
    // TODO
  }
```

onModuleDestroy — NestJS เรียกเองตอนปิด: ปิดการเชื่อมต่อ (ยังไม่ได้ทำ)

**บรรทัด 26–29**

```ts
  /** ทำหลายตารางใน transaction เดียว */
  async transaction(fn: (tx: unknown) => Promise<unknown>) {
    // TODO
  }
```

transaction — ทำหลายคำสั่งเป็นชุดเดียว ถ้าพลาดกลางทางให้ย้อนกลับทั้งหมด (ยังไม่ได้ทำ)

**บรรทัด 30**

```ts
}
```

ปิด class
