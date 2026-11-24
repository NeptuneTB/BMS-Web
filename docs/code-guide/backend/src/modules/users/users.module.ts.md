# `backend/src/modules/users/users.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/users/`](README.md) · ไฟล์จริง: [`backend/src/modules/users/users.module.ts`](../../../../../../backend/src/modules/users/users.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "บัญชีผู้ใช้" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/users/profile.controller.ts`](profile.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](users.controller.ts.md)
- [`backend/src/modules/users/users.service.ts`](users.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 2**

```ts
import { UsersController } from './users.controller.ts';
```

ดึง UsersController (ตัวรับคำขอ) มาใช้ — จากไฟล์ users.controller.ts

**บรรทัด 3**

```ts
import { ProfileController } from './profile.controller.ts';
```

ดึง ProfileController (ตัวรับคำขอ) มาใช้ — จากไฟล์ profile.controller.ts

**บรรทัด 4**

```ts
import { UsersService } from './users.service.ts';
```

ดึง UsersService (ตัวทำงาน) มาใช้ — จากไฟล์ users.service.ts

**บรรทัด 6–10**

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

**บรรทัด 11**

```ts
export class UsersModule {}
```

ประกาศ class UsersModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
