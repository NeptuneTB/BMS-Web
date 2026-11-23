# `backend/src/modules/audit-logs/audit-logs.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/audit-logs/audit-logs.module.ts`](../../../../../../../backend/src/modules/audit-logs/audit-logs.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "บันทึกการใช้งาน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 18**

```ts
import { AuditLogsController } from './audit-logs.controller.ts';
```

ดึง AuditLogsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ audit-logs.controller.ts

**บรรทัด 19**

```ts
import { AuditLogsService } from './audit-logs.service.ts';
```

ดึง AuditLogsService (ตัวทำงาน) มาใช้ — จากไฟล์ audit-logs.service.ts

**บรรทัด 20**

```ts
import { AuditLogsRepository } from './audit-logs.repository.ts';
```

ดึง AuditLogsRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ audit-logs.repository.ts

**บรรทัด 22–26**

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

**บรรทัด 27**

```ts
export class AuditLogsModule {}
```

ประกาศ class AuditLogsModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
