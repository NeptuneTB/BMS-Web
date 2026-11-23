# `backend/src/modules/users/users.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/users/users.module.ts`](../../../../../../../backend/src/modules/users/users.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "บัญชีผู้ใช้" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { UsersController } from './users.controller.ts';
```

ดึง UsersController (ตัวรับคำขอ) มาใช้ — จากไฟล์ users.controller.ts

**บรรทัด 19**

```ts
import { ProfileController } from './profile.controller.ts';
```

ดึง ProfileController (ตัวรับคำขอ) มาใช้ — จากไฟล์ profile.controller.ts

**บรรทัด 20**

```ts
import { UsersService } from './users.service.ts';
```

ดึง UsersService (ตัวทำงาน) มาใช้ — จากไฟล์ users.service.ts

**บรรทัด 22–26**

```ts
@Module({
  controllers: [UsersController, ProfileController],
  providers: [UsersService],
  exports: [UsersService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: UsersController, ProfileController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: UsersService
- exports = ให้โมดูลอื่นยืมใช้ได้: UsersService

**บรรทัด 27**

```ts
export class UsersModule {}
```

ประกาศ class UsersModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
