# `backend/src/app.module.ts`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/app.module.ts`](../../../../backend/src/app.module.ts) · 47 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูลทั้งหมดของ API: รวมทุกโมดูลธุรกิจ และตั้งยาม AuthGuard + PermissionsGuard ให้ทำงานกับทุกคำขอ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/guards/auth.guard.ts`](common/guards/auth.guard.ts.md) — `AuthGuard`
- [`backend/src/common/guards/permissions.guard.ts`](common/guards/permissions.guard.ts.md) — `PermissionsGuard`
- [`backend/src/database/database.module.ts`](database/database.module.ts.md) — `DatabaseModule`
- [`backend/src/integrations/file-storage/file-storage.module.ts`](integrations/file-storage/file-storage.module.ts.md) — `FileStorageModule`
- [`backend/src/modules/auth/auth.module.ts`](modules/auth/auth.module.ts.md) — `AuthModule`
- [`backend/src/modules/users/users.module.ts`](modules/users/users.module.ts.md) — `UsersModule`
- [`backend/src/modules/equipment/equipment.module.ts`](modules/equipment/equipment.module.ts.md) — `EquipmentModule`
- [`backend/src/modules/attachments/attachments.module.ts`](modules/attachments/attachments.module.ts.md) — `AttachmentsModule`
- [`backend/src/modules/notifications/notifications.module.ts`](modules/notifications/notifications.module.ts.md) — `NotificationsModule`
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](modules/inspection-occurrences/inspection-occurrences.module.ts.md) — `InspectionOccurrencesModule`
- [`backend/src/modules/work-orders/work-orders.module.ts`](modules/work-orders/work-orders.module.ts.md) — `WorkOrdersModule`
- [`backend/src/modules/roles-permissions/roles-permissions.module.ts`](modules/roles-permissions/roles-permissions.module.ts.md) — `RolesPermissionsModule`
- [`backend/src/modules/audit-logs/audit-logs.module.ts`](modules/audit-logs/audit-logs.module.ts.md) — `AuditLogsModule`
- [`backend/src/modules/reports/reports.module.ts`](modules/reports/reports.module.ts.md) — `ReportsModule`
- [`backend/src/modules/dashboard/dashboard.module.ts`](modules/dashboard/dashboard.module.ts.md) — `DashboardModule`
- [`backend/src/modules/health/health.module.ts`](modules/health/health.module.ts.md) — `HealthModule`
- [`backend/src/modules/client-config/client-config.module.ts`](modules/client-config/client-config.module.ts.md) — `ClientConfigModule`
- [`backend/src/modules/outbox/outbox.module.ts`](modules/outbox/outbox.module.ts.md) — `OutboxModule`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/core`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/main.ts`](main.ts.md)
- [`backend/src/openapi.ts`](openapi.ts.md)
- [`backend/test/app.e2e-spec.ts`](../test/app.e2e-spec.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AppModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 22](../../../../backend/src/app.module.ts#L22)

```ts
export class AppModule {}
```
