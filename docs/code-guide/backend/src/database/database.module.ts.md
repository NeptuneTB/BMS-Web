# `backend/src/database/database.module.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/database/`](README.md) · ไฟล์จริง: [`backend/src/database/database.module.ts`](../../../../../backend/src/database/database.module.ts)

## ไฟล์นี้ทำอะไร

โมดูลฐานข้อมูล — ทำให้ทุกโมดูลหยิบ PrismaService (ตัวเชื่อมฐานข้อมูล) ไปใช้ได้

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/database/prisma.service.ts`](prisma.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../app.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../worker/worker.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Global, Module } from '@nestjs/common';
```

ดึงป้าย @Global และ @Module

**บรรทัด 2**

```ts
import { PrismaService } from './prisma.service.ts';
```

ดึงตัวเชื่อมฐานข้อมูล

**บรรทัด 4**

```ts
@Global()
```

@Global = ทุกโมดูลใช้ได้โดยไม่ต้องขอยืม

**บรรทัด 5–8**

```ts
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
```

โมดูลนี้สร้าง PrismaService และให้ยืมออกไป

**บรรทัด 9**

```ts
export class DatabaseModule {}
```

ประกาศ class DatabaseModule
