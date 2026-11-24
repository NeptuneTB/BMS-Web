# `backend/src/modules/audit-logs/audit-logs.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/audit-logs/`](README.md) · ไฟล์จริง: [`backend/src/modules/audit-logs/audit-logs.module.ts`](../../../../../../backend/src/modules/audit-logs/audit-logs.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "บันทึกการใช้งาน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/audit-logs/audit-logs.controller.ts`](audit-logs.controller.ts.md)
- [`backend/src/modules/audit-logs/audit-logs.repository.ts`](audit-logs.repository.ts.md)
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](audit-logs.service.ts.md)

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
import { AuditLogsController } from './audit-logs.controller.ts';
```

ดึง AuditLogsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ audit-logs.controller.ts

**บรรทัด 3**

```ts
import { AuditLogsService } from './audit-logs.service.ts';
```

ดึง AuditLogsService (ตัวทำงาน) มาใช้ — จากไฟล์ audit-logs.service.ts

**บรรทัด 4**

```ts
import { AuditLogsRepository } from './audit-logs.repository.ts';
```

ดึง AuditLogsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ audit-logs.repository.ts

**บรรทัด 6–10**

```ts
@Module({
  controllers: [AuditLogsController],
  providers: [AuditLogsService, AuditLogsRepository],
  exports: [AuditLogsService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: AuditLogsController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: AuditLogsService, AuditLogsRepository
- exports = ให้โมดูลอื่นยืมใช้ได้: AuditLogsService

**บรรทัด 11**

```ts
export class AuditLogsModule {}
```

ประกาศ class AuditLogsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
