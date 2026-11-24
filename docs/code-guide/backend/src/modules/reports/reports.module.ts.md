# `backend/src/modules/reports/reports.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/reports.module.ts`](../../../../../../backend/src/modules/reports/reports.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "รายงาน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/reports/reports.controller.ts`](reports.controller.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](reports.service.ts.md)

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
import { ReportsController } from './reports.controller.ts';
```

ดึง ReportsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ reports.controller.ts

**บรรทัด 3**

```ts
import { ReportsService } from './reports.service.ts';
```

ดึง ReportsService (ตัวทำงาน) มาใช้ — จากไฟล์ reports.service.ts

**บรรทัด 5–9**

```ts
@Module({
  controllers: [ReportsController],
  providers: [ReportsService],
  exports: [ReportsService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: ReportsController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: ReportsService
- exports = ให้โมดูลอื่นยืมใช้ได้: ReportsService

**บรรทัด 10**

```ts
export class ReportsModule {}
```

ประกาศ class ReportsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
