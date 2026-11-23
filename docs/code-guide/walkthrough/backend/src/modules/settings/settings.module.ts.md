# `backend/src/modules/settings/settings.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/settings/settings.module.ts`](../../../../../../../backend/src/modules/settings/settings.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "ค่าตั้งระบบ" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { SettingsController } from './settings.controller.ts';
```

ดึง SettingsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ settings.controller.ts

**บรรทัด 19**

```ts
import { SettingsService } from './settings.service.ts';
```

ดึง SettingsService (ตัวทำงาน) มาใช้ — จากไฟล์ settings.service.ts

**บรรทัด 20**

```ts
import { SettingsRepository } from './settings.repository.ts';
```

ดึง SettingsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ settings.repository.ts

**บรรทัด 22–26**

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

**บรรทัด 27**

```ts
export class SettingsModule {}
```

ประกาศ class SettingsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
