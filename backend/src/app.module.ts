import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.ts';
import { AppService } from './app.service.ts';
import { DatabaseModule } from './database/database.module.ts';
import { FileStorageModule } from './integrations/file-storage/file-storage.module.ts';
import { IdentityModule } from './integrations/identity/identity.module.ts';
import { EmailModule } from './integrations/email/email.module.ts';
import { AuthModule } from './modules/auth/auth.module.ts';
import { AccountsModule } from './modules/accounts/accounts.module.ts';
import { DevicesModule } from './modules/devices/devices.module.ts';
import { RecordsModule } from './modules/records/records.module.ts';
import { AttachmentsModule } from './modules/attachments/attachments.module.ts';
import { CalendarModule } from './modules/calendar/calendar.module.ts';
import { NotificationsModule } from './modules/notifications/notifications.module.ts';
import { SeedModule } from './modules/seed/seed.module.ts';
import { OrganizationsModule } from './modules/organizations/organizations.module.ts';
import { BuildingsModule } from './modules/buildings/buildings.module.ts';
import { LocationsModule } from './modules/locations/locations.module.ts';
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
import { DataTransferModule } from './modules/data-transfer/data-transfer.module.ts';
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
    IdentityModule,
    EmailModule,
    // ---- ตาม mockup ----
    AuthModule,
    AccountsModule,
    DevicesModule,
    RecordsModule,
    AttachmentsModule,
    CalendarModule,
    NotificationsModule,
    SeedModule,
    // ---- ตาม architecture ----
    OrganizationsModule,
    BuildingsModule,
    LocationsModule,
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
    DataTransferModule,
    OutboxModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
