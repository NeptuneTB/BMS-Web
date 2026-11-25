import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './common/guards/auth.guard.ts';
import { PermissionsGuard } from './common/guards/permissions.guard.ts';
import { createObserveModule } from '@nestjs/observe';
import { DatabaseModule } from './database/database.module.ts';
import { FileStorageModule } from './integrations/file-storage/file-storage.module.ts';
import { AuthModule } from './modules/auth/auth.module.ts';
import { UsersModule } from './modules/users/users.module.ts';
import { EquipmentModule } from './modules/equipment/equipment.module.ts';
import { AttachmentsModule } from './modules/attachments/attachments.module.ts';
import { NotificationsModule } from './modules/notifications/notifications.module.ts';
// import { EquipmentCatalogModule } from './modules/equipment-catalog/equipment-catalog.module.ts';
// import { MaintenancePlansModule } from './modules/maintenance-plans/maintenance-plans.module.ts';
// import { InspectionTemplatesModule } from './modules/inspection-templates/inspection-templates.module.ts';
import { InspectionOccurrencesModule } from './modules/inspection-occurrences/inspection-occurrences.module.ts';
import { WorkOrdersModule } from './modules/work-orders/work-orders.module.ts';
import { RolesPermissionsModule } from './modules/roles-permissions/roles-permissions.module.ts';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module.ts';
// import { SettingsModule } from './modules/settings/settings.module.ts';
import { ReportsModule } from './modules/reports/reports.module.ts';
import { DashboardModule } from './modules/dashboard/dashboard.module.ts';
import { HealthModule } from './modules/health/health.module.ts';
import { ClientConfigModule } from './modules/client-config/client-config.module.ts';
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
    InspectionOccurrencesModule,
    AuditLogsModule,
    HealthModule,
    ClientConfigModule,
    RolesPermissionsModule,
    OutboxModule,
    WorkOrdersModule,
    DashboardModule,
    ReportsModule,
    // ---- ยังไม่ยืนยันรายละเอียด (โครงไว้ ยังไม่เปิดใช้) ----
    // EquipmentCatalogModule, MaintenancePlansModule, InspectionTemplatesModule, SettingsModule
  ],
  providers: [
    // ทุก endpoint ต้องล็อกอิน (ยกเว้น @Public) แล้วตรวจสิทธิ์ตาม @RequirePermissions
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
})
export class AppModule {}
