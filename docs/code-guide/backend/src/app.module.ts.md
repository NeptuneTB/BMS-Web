# `backend/src/app.module.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/app.module.ts`](../../../../backend/src/app.module.ts)

## ไฟล์นี้ทำอะไร

ทะเบียนกลางของ backend — ลงชื่อทุกโมดูลให้ NestJS รู้จัก ถ้าโมดูลไม่อยู่ในรายการนี้ API ของโมดูลนั้นจะเรียกไม่ได้

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/app.controller.ts`](app.controller.ts.md)
- [`backend/src/app.service.ts`](app.service.ts.md)
- [`backend/src/database/database.module.ts`](database/database.module.ts.md)
- [`backend/src/integrations/file-storage/file-storage.module.ts`](integrations/file-storage/file-storage.module.ts.md)
- [`backend/src/modules/attachments/attachments.module.ts`](modules/attachments/attachments.module.ts.md)
- [`backend/src/modules/audit-logs/audit-logs.module.ts`](modules/audit-logs/audit-logs.module.ts.md)
- [`backend/src/modules/auth/auth.module.ts`](modules/auth/auth.module.ts.md)
- [`backend/src/modules/dashboard/dashboard.module.ts`](modules/dashboard/dashboard.module.ts.md)
- [`backend/src/modules/equipment-catalog/equipment-catalog.module.ts`](modules/equipment-catalog/equipment-catalog.module.ts.md)
- [`backend/src/modules/equipment/equipment.module.ts`](modules/equipment/equipment.module.ts.md)
- [`backend/src/modules/health/health.module.ts`](modules/health/health.module.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](modules/inspection-occurrences/inspection-occurrences.module.ts.md)
- [`backend/src/modules/inspection-templates/inspection-templates.module.ts`](modules/inspection-templates/inspection-templates.module.ts.md)
- [`backend/src/modules/maintenance-plans/maintenance-plans.module.ts`](modules/maintenance-plans/maintenance-plans.module.ts.md)
- [`backend/src/modules/notifications/notifications.module.ts`](modules/notifications/notifications.module.ts.md)
- [`backend/src/modules/outbox/outbox.module.ts`](modules/outbox/outbox.module.ts.md)
- [`backend/src/modules/reports/reports.module.ts`](modules/reports/reports.module.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](modules/roles-permissions/roles-permissions.module.ts.md)
- [`backend/src/modules/seed/seed.module.ts`](modules/seed/seed.module.ts.md)
- [`backend/src/modules/settings/settings.module.ts`](modules/settings/settings.module.ts.md)
- [`backend/src/modules/users/users.module.ts`](modules/users/users.module.ts.md)
- [`backend/src/modules/work-orders/work-orders.module.ts`](modules/work-orders/work-orders.module.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/main.ts`](main.ts.md)
- [`backend/test/app.e2e-spec.ts`](../test/app.e2e-spec.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงป้าย @Module

**บรรทัด 2**

```ts
import { createObserveModule } from '@nestjs/observe';
```

ดึงตัวสร้างโมดูลวัดผลการทำงาน (NestJS Observe — บริการภายนอกสำหรับดูประสิทธิภาพ)

**บรรทัด 3–4**

```ts
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
```

ดึง controller และ service ของหน้าแรก API (จากแม่แบบ)

**บรรทัด 5**

```ts
import { DatabaseModule } from './database/database.module.ts';
```

ดึงโมดูลฐานข้อมูล

**บรรทัด 6**

```ts
import { FileStorageModule } from './integrations/file-storage/file-storage.module.ts';
```

ดึงโมดูลที่เก็บไฟล์

**บรรทัด 7–24**

```ts
import { AuthModule } from './modules/auth/auth.module.ts';
import { UsersModule } from './modules/users/users.module.ts';
import { EquipmentModule } from './modules/equipment/equipment.module.ts';
import { AttachmentsModule } from './modules/attachments/attachments.module.ts';
import { NotificationsModule } from './modules/notifications/notifications.module.ts';
import { SeedModule } from './modules/seed/seed.module.ts';
import { EquipmentCatalogModule } from './modules/equipment-catalog/equipment-catalog.module.ts';
import { MaintenancePlansModule } from './modules/maintenance-plans/maintenance-plans.module.ts';
import { InspectionTemplatesModule } from './modules/inspection-templates/inspection-templates.module.ts';
import { InspectionOccurrencesModule } from './modules/inspection-occurrences/inspection-occurrences.module.ts';
import { WorkOrdersModule } from './modules/work-orders/work-orders.module.ts';
import { RolesPermissionsModule } from './modules/roles-permissions/roles-permissions.module.ts';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module.ts';
import { SettingsModule } from './modules/settings/settings.module.ts';
import { ReportsModule } from './modules/reports/reports.module.ts';
import { DashboardModule } from './modules/dashboard/dashboard.module.ts';
import { HealthModule } from './modules/health/health.module.ts';
import { OutboxModule } from './modules/outbox/outbox.module.ts';
```

ดึงโมดูลธุรกิจทุกโมดูล หนึ่งบรรทัดต่อหนึ่งโมดูล (auth, users, equipment, attachments, notifications, seed, equipment-catalog, maintenance-plans, inspection-templates, inspection-occurrences, work-orders, roles-permissions, audit-logs, settings, reports, dashboard, health, outbox)

**บรรทัด 26**

```ts
export const { ObserveModule, ObserveInstrument } = createObserveModule();
```

สร้างโมดูลวัดผลการทำงาน และตัววัดที่ main.ts ใช้

**บรรทัด 28**

```ts
@Module({
```

เริ่มป้าย @Module ของทะเบียนกลาง

**บรรทัด 29**

```ts
  imports: [
```

เริ่มรายการโมดูลที่ใช้

**บรรทัด 30–32**

```ts
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
```

คอมเมนต์ (จากผู้ให้บริการ Observe) อธิบายวิธีลงทะเบียนรับรหัส

**บรรทัด 33–37**

```ts
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
```

เปิดโมดูลวัดผล ด้วยรหัสจาก .env (ถ้าไม่มีใช้ข้อความแทนที่) ตั้งชื่อบริการว่า backend

**บรรทัด 38**

```ts
    // ---- Infrastructure ----
```

คอมเมนต์หัวกลุ่มโครงสร้างพื้นฐาน

**บรรทัด 39**

```ts
    DatabaseModule,
```

ฐานข้อมูล

**บรรทัด 40**

```ts
    FileStorageModule,
```

ที่เก็บไฟล์

**บรรทัด 41**

```ts
    // ---- โมดูลธุรกิจ (รวมโมดูลตาม mockup เข้าแล้ว — ADR-0002) ----
```

คอมเมนต์หัวกลุ่มโมดูลธุรกิจ

**บรรทัด 42–59**

```ts
    AuthModule,
    UsersModule, // เดิม accounts
    EquipmentModule, // เดิม devices
    AttachmentsModule,
    NotificationsModule,
    SeedModule,
    EquipmentCatalogModule,
    MaintenancePlansModule,
    InspectionTemplatesModule,
    InspectionOccurrencesModule,
    WorkOrdersModule,
    RolesPermissionsModule,
    AuditLogsModule,
    SettingsModule,
    ReportsModule,
    DashboardModule,
    HealthModule,
    OutboxModule,
```

ลงชื่อโมดูลธุรกิจทีละโมดูล (คอมเมนต์ท้ายบรรทัดบอกชื่อเดิมตาม mockup)

**บรรทัด 60**

```ts
  ],
```

ปิดรายการโมดูล

**บรรทัด 61**

```ts
  controllers: [AppController],
```

controller ของทะเบียนกลางเอง (หน้าแรก API)

**บรรทัด 62**

```ts
  providers: [AppService],
```

service ของทะเบียนกลางเอง

**บรรทัด 63**

```ts
})
```

ปิดป้าย

**บรรทัด 64**

```ts
export class AppModule {}
```

ประกาศ class AppModule (ตัวทะเบียน) และส่งออกให้ main.ts ใช้
