# `backend/src/modules/roles-permissions/roles-permissions.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](../../../../../../../backend/src/modules/roles-permissions/roles-permissions.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "บทบาทและสิทธิ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { RolesPermissionsController } from './roles-permissions.controller.ts';
```

ดึง RolesPermissionsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ roles-permissions.controller.ts

**บรรทัด 19**

```ts
import { RolesPermissionsService } from './roles-permissions.service.ts';
```

ดึง RolesPermissionsService (ตัวทำงาน) มาใช้ — จากไฟล์ roles-permissions.service.ts

**บรรทัด 20**

```ts
import { RolesPermissionsRepository } from './roles-permissions.repository.ts';
```

ดึง RolesPermissionsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ roles-permissions.repository.ts

**บรรทัด 22–26**

```ts
@Module({
  controllers: [RolesPermissionsController],
  providers: [RolesPermissionsService, RolesPermissionsRepository],
  exports: [RolesPermissionsService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: RolesPermissionsController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: RolesPermissionsService, RolesPermissionsRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: RolesPermissionsService

**บรรทัด 27**

```ts
export class RolesPermissionsModule {}
```

ประกาศ class RolesPermissionsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
