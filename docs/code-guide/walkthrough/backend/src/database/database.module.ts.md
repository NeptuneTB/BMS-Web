# `backend/src/database/database.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/database/database.module.ts`](../../../../../../backend/src/database/database.module.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

โมดูลฐานข้อมูล — ทำให้ทุกโมดูลหยิบ PrismaService (ตัวเชื่อมฐานข้อมูล) ไปใช้ได้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { Global, Module } from '@nestjs/common';
```

ดึงป้าย @Global และ @Module

**บรรทัด 16**

```ts
import { PrismaService } from './prisma.service.ts';
```

ดึงตัวเชื่อมฐานข้อมูล

**บรรทัด 18**

```ts
@Global()
```

@Global = ทุกโมดูลใช้ได้โดยไม่ต้องขอยืม

**บรรทัด 19–22**

```ts
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
```

โมดูลนี้สร้าง PrismaService และให้ยืมออกไป

**บรรทัด 23**

```ts
export class DatabaseModule {}
```

ประกาศ class DatabaseModule
