# `backend/src/app.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/app.module.ts`](../../../../../backend/src/app.module.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

ทะเบียนกลางของ backend — ลงชื่อทุกโมดูลให้ NestJS รู้จัก ถ้าโมดูลไม่อยู่ในรายการนี้ API ของโมดูลนั้นจะเรียกไม่ได้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (27 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 28**

```ts
import { Module } from '@nestjs/common';
```

ดึงป้าย @Module

**บรรทัด 29**

```ts
import { createObserveModule } from '@nestjs/observe';
```

ดึงตัวสร้างโมดูลวัดผลการทำงาน (NestJS Observe — บริการภายนอกสำหรับดูประสิทธิภาพ)

**บรรทัด 30–31**

```ts
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
```

ดึง controller และ service ของหน้าแรก API (จากแม่แบบ)

**บรรทัด 32**

```ts
import { DatabaseModule } from './database/database.module.ts';
```

ดึงโมดูลฐานข้อมูล

**บรรทัด 33**

```ts
import { FileStorageModule } from './integrations/file-storage/file-storage.module.ts';
```

ดึงโมดูลที่เก็บไฟล์

**บรรทัด 34–51**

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

**บรรทัด 53**

```ts
export const { ObserveModule, ObserveInstrument } = createObserveModule();
```

สร้างโมดูลวัดผลการทำงาน และตัววัดที่ main.ts ใช้

**บรรทัด 55**

```ts
@Module({
```

เริ่มป้าย @Module ของทะเบียนกลาง

**บรรทัด 56**

```ts
  imports: [
```

เริ่มรายการโมดูลที่ใช้

**บรรทัด 57–59**

```ts
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
```

คอมเมนต์ (จากผู้ให้บริการ Observe) อธิบายวิธีลงทะเบียนรับรหัส

**บรรทัด 60–64**

```ts
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
```

เปิดโมดูลวัดผล ด้วยรหัสจาก .env (ถ้าไม่มีใช้ข้อความแทนที่) ตั้งชื่อบริการว่า backend

**บรรทัด 65**

```ts
    // ---- Infrastructure ----
```

คอมเมนต์หัวกลุ่มโครงสร้างพื้นฐาน

**บรรทัด 66**

```ts
    DatabaseModule,
```

ฐานข้อมูล

**บรรทัด 67**

```ts
    FileStorageModule,
```

ที่เก็บไฟล์

**บรรทัด 68**

```ts
    // ---- โมดูลธุรกิจ (รวมโมดูลตาม mockup เข้าแล้ว — ADR-0002) ----
```

คอมเมนต์หัวกลุ่มโมดูลธุรกิจ

**บรรทัด 69–86**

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

**บรรทัด 87**

```ts
  ],
```

ปิดรายการโมดูล

**บรรทัด 88**

```ts
  controllers: [AppController],
```

controller ของทะเบียนกลางเอง (หน้าแรก API)

**บรรทัด 89**

```ts
  providers: [AppService],
```

service ของทะเบียนกลางเอง

**บรรทัด 90**

```ts
})
```

ปิดป้าย

**บรรทัด 91**

```ts
export class AppModule {}
```

ประกาศ class AppModule (ตัวทะเบียน) และส่งออกให้ main.ts ใช้
