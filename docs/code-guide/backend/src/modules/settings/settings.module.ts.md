# `backend/src/modules/settings/settings.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/settings/`](README.md) · ไฟล์จริง: [`backend/src/modules/settings/settings.module.ts`](../../../../../../backend/src/modules/settings/settings.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "ค่าตั้งระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/settings/settings.controller.ts`](settings.controller.ts.md)
- [`backend/src/modules/settings/settings.repository.ts`](settings.repository.ts.md)
- [`backend/src/modules/settings/settings.service.ts`](settings.service.ts.md)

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
import { SettingsController } from './settings.controller.ts';
```

ดึง SettingsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ settings.controller.ts

**บรรทัด 3**

```ts
import { SettingsService } from './settings.service.ts';
```

ดึง SettingsService (ตัวทำงาน) มาใช้ — จากไฟล์ settings.service.ts

**บรรทัด 4**

```ts
import { SettingsRepository } from './settings.repository.ts';
```

ดึง SettingsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ settings.repository.ts

**บรรทัด 6–10**

```ts
@Module({
  controllers: [SettingsController],
  providers: [SettingsService, SettingsRepository],
  exports: [SettingsService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: SettingsController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: SettingsService, SettingsRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: SettingsService

**บรรทัด 11**

```ts
export class SettingsModule {}
```

ประกาศ class SettingsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
