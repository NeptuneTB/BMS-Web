import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './common/guards/auth.guard.ts';
import { PermissionsGuard } from './common/guards/permissions.guard.ts';
import { DatabaseModule } from './database/database.module.ts';
import { FileStorageModule } from './integrations/file-storage/file-storage.module.ts';
import { AuthModule } from './modules/auth/auth.module.ts';
import { UsersModule } from './modules/users/users.module.ts';
import { EquipmentModule } from './modules/equipment/equipment.module.ts';
import { AttachmentsModule } from './modules/attachments/attachments.module.ts';
import { NotificationsModule } from './modules/notifications/notifications.module.ts';
import { InspectionOccurrencesModule } from './modules/inspection-occurrences/inspection-occurrences.module.ts';
import { WorkOrdersModule } from './modules/work-orders/work-orders.module.ts';
import { RolesPermissionsModule } from './modules/roles-permissions/roles-permissions.module.ts';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module.ts';
import { ReportsModule } from './modules/reports/reports.module.ts';
import { DashboardModule } from './modules/dashboard/dashboard.module.ts';
import { HealthModule } from './modules/health/health.module.ts';
import { ClientConfigModule } from './modules/client-config/client-config.module.ts';
import { OutboxModule } from './modules/outbox/outbox.module.ts';

@Module({
  imports: [
    DatabaseModule,
    FileStorageModule,
    AuthModule,
    UsersModule,
    EquipmentModule,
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
  ],
  providers: [
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
})
export class AppModule {}
