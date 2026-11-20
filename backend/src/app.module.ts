import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './database/database.module.js';
import { FileStorageModule } from './integrations/file-storage/file-storage.module.js';
import { IdentityModule } from './integrations/identity/identity.module.js';
import { EmailModule } from './integrations/email/email.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { AccountsModule } from './modules/accounts/accounts.module.js';
import { DevicesModule } from './modules/devices/devices.module.js';
import { RecordsModule } from './modules/records/records.module.js';
import { AttachmentsModule } from './modules/attachments/attachments.module.js';
import { CalendarModule } from './modules/calendar/calendar.module.js';
import { NotificationsModule } from './modules/notifications/notifications.module.js';
import { SeedModule } from './modules/seed/seed.module.js';
import { OrganizationsModule } from './modules/organizations/organizations.module.js';
import { BuildingsModule } from './modules/buildings/buildings.module.js';
import { LocationsModule } from './modules/locations/locations.module.js';
import { EquipmentCatalogModule } from './modules/equipment-catalog/equipment-catalog.module.js';
import { MaintenancePlansModule } from './modules/maintenance-plans/maintenance-plans.module.js';
import { InspectionTemplatesModule } from './modules/inspection-templates/inspection-templates.module.js';
import { InspectionOccurrencesModule } from './modules/inspection-occurrences/inspection-occurrences.module.js';
import { WorkOrdersModule } from './modules/work-orders/work-orders.module.js';
import { RolesPermissionsModule } from './modules/roles-permissions/roles-permissions.module.js';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module.js';
import { SettingsModule } from './modules/settings/settings.module.js';
import { ReportsModule } from './modules/reports/reports.module.js';
import { DashboardModule } from './modules/dashboard/dashboard.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { DataTransferModule } from './modules/data-transfer/data-transfer.module.js';
import { OutboxModule } from './modules/outbox/outbox.module.js';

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
