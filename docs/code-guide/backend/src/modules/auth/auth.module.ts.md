# `backend/src/modules/auth/auth.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/auth/`](README.md) · ไฟล์จริง: [`backend/src/modules/auth/auth.module.ts`](../../../../../../backend/src/modules/auth/auth.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "การเข้าสู่ระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/auth/auth.controller.ts`](auth.controller.ts.md)
- [`backend/src/modules/auth/auth.service.ts`](auth.service.ts.md)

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
import { AuthController } from './auth.controller.ts';
```

ดึง AuthController (ตัวรับคำขอ) มาใช้ — จากไฟล์ auth.controller.ts

**บรรทัด 3**

```ts
import { AuthService } from './auth.service.ts';
```

ดึง AuthService (ตัวทำงาน) มาใช้ — จากไฟล์ auth.service.ts

**บรรทัด 5–9**

```ts
@Module({
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: AuthController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: AuthService
- exports = ให้โมดูลอื่นยืมใช้ได้: AuthService

**บรรทัด 10**

```ts
export class AuthModule {}
```

ประกาศ class AuthModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
