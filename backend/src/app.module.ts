/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ศูนย์รวมของ backend — ลงทะเบียนทุกโมดูล (users, equipment, inspection-occurrences, work-orders ฯลฯ)
 *   ให้ NestJS รู้จัก ถ้าโมดูลไม่ได้อยู่ที่นี่ API ของโมดูลนั้นจะใช้ไม่ได้
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - app.controller.ts
 *   - app.service.ts
 *   - database/database.module.ts
 *   - integrations/file-storage/file-storage.module.ts
 *   - modules/attachments/attachments.module.ts
 *   - modules/audit-logs/audit-logs.module.ts
 *   - modules/auth/auth.module.ts
 *   - modules/dashboard/dashboard.module.ts
 *   - modules/equipment-catalog/equipment-catalog.module.ts
 *   - modules/equipment/equipment.module.ts
 *   - modules/health/health.module.ts
 *   - modules/inspection-occurrences/inspection-occurrences.module.ts
 *   - …และอีก 10 ไฟล์ (ดู docs/code-guide/file-map.md)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - main.ts
 *   - backend/test/app.e2e-spec.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
import { DatabaseModule } from './database/database.module.ts';
import { FileStorageModule } from './integrations/file-storage/file-storage.module.ts';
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

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
    // ---- Infrastructure ----
    DatabaseModule,
    FileStorageModule,
    // ---- โมดูลธุรกิจ (รวมโมดูลตาม mockup เข้าแล้ว — ADR-0002) ----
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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
