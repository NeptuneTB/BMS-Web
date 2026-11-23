# `backend/src/modules/auth/auth.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/auth/auth.module.ts`](../../../../../../../backend/src/modules/auth/auth.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "การเข้าสู่ระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 17**

```ts
import { AuthController } from './auth.controller.ts';
```

ดึง AuthController (ตัวรับคำขอ) มาใช้ — จากไฟล์ auth.controller.ts

**บรรทัด 18**

```ts
import { AuthService } from './auth.service.ts';
```

ดึง AuthService (ตัวทำงาน) มาใช้ — จากไฟล์ auth.service.ts

**บรรทัด 20–24**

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

**บรรทัด 25**

```ts
export class AuthModule {}
```

ประกาศ class AuthModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
