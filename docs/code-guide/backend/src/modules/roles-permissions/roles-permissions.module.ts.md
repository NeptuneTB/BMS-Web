# `backend/src/modules/roles-permissions/roles-permissions.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/roles-permissions/`](README.md) · ไฟล์จริง: [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](../../../../../../backend/src/modules/roles-permissions/roles-permissions.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "บทบาทและสิทธิ์" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](roles-permissions.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.repository.ts`](roles-permissions.repository.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](roles-permissions.service.ts.md)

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
import { RolesPermissionsController } from './roles-permissions.controller.ts';
```

ดึง RolesPermissionsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ roles-permissions.controller.ts

**บรรทัด 3**

```ts
import { RolesPermissionsService } from './roles-permissions.service.ts';
```

ดึง RolesPermissionsService (ตัวทำงาน) มาใช้ — จากไฟล์ roles-permissions.service.ts

**บรรทัด 4**

```ts
import { RolesPermissionsRepository } from './roles-permissions.repository.ts';
```

ดึง RolesPermissionsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ roles-permissions.repository.ts

**บรรทัด 6–10**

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

**บรรทัด 11**

```ts
export class RolesPermissionsModule {}
```

ประกาศ class RolesPermissionsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
