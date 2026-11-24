# `backend/src/database/prisma.service.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/database/`](README.md) · ไฟล์จริง: [`backend/src/database/prisma.service.ts`](../../../../../backend/src/database/prisma.service.ts)

## ไฟล์นี้ทำอะไร

ตัวเชื่อมฐานข้อมูล PostgreSQL กลาง — ทุก repository จะอ่าน/เขียนฐานข้อมูลผ่านตัวนี้ ยังไม่ได้ทำ (ต้องสร้าง schema ก่อน)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/database/database.module.ts`](database.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
/** Prisma Client (เชื่อม PostgreSQL) — ติดตั้ง @prisma/client แล้วค่อย extends PrismaClient */
```

คอมเมนต์: ติดตั้ง Prisma Client แล้วค่อยต่อยอด

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class PrismaService {
```

ประกาศ class PrismaService

**บรรทัด 6–9**

```ts
  /** เชื่อมต่อฐานข้อมูลตอนเริ่ม */
  async onModuleInit() {
    // TODO
  }
```

onModuleInit — NestJS เรียกเองตอนเริ่ม: เชื่อมฐานข้อมูล (ยังไม่ได้ทำ)

**บรรทัด 11–14**

```ts
  /** ปิดการเชื่อมต่อ */
  async onModuleDestroy() {
    // TODO
  }
```

onModuleDestroy — NestJS เรียกเองตอนปิด: ปิดการเชื่อมต่อ (ยังไม่ได้ทำ)

**บรรทัด 16–19**

```ts
  /** ทำหลายตารางใน transaction เดียว */
  async transaction(fn: (tx: unknown) => Promise<unknown>) {
    // TODO
  }
```

transaction — ทำหลายคำสั่งเป็นชุดเดียว ถ้าพลาดกลางทางให้ย้อนกลับทั้งหมด (ยังไม่ได้ทำ)

**บรรทัด 20**

```ts
}
```

ปิด class
