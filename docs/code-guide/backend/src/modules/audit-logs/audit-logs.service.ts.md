# `backend/src/modules/audit-logs/audit-logs.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/audit-logs/`](README.md) · ไฟล์จริง: [`backend/src/modules/audit-logs/audit-logs.service.ts`](../../../../../../backend/src/modules/audit-logs/audit-logs.service.ts) · 31 บรรทัด

## ไฟล์นี้ทำอะไร

บันทึกว่าใครทำอะไรเมื่อไร (เช่น สร้าง / แก้ / ลบ) ลงตาราง audit_logs — ถ้าบันทึกไม่สำเร็จจะไม่ทำให้งานหลักล้ม

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.service.ts`](../attachments/attachments.service.ts.md)
- [`backend/src/modules/audit-logs/audit-logs.module.ts`](audit-logs.module.ts.md)
- [`backend/src/modules/audit-logs/tests/audit-logs.service.spec.ts`](tests/audit-logs.service.spec.ts.md)
- [`backend/src/modules/auth/auth.service.ts`](../auth/auth.service.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](../equipment/equipment.service.ts.md)
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](../inspection-occurrences/auto-confirm.service.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../inspection-occurrences/recurrence.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/notifications/notification-rules.service.ts`](../notifications/notification-rules.service.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](../reports/reports.service.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../roles-permissions/roles-permissions.service.ts.md)
- [`backend/src/modules/users/users.service.ts`](../users/users.service.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../work-orders/work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AuditLogsService`

Service / Provider · export · [บรรทัด 5](../../../../../../backend/src/modules/audit-logs/audit-logs.service.ts#L5)

```ts
export class AuditLogsService
```

บันทึกการใช้งาน (ใครทำอะไรเมื่อไร) — การบันทึกพลาดจะไม่ทำให้งานหลักล้ม

#### `AuditLogsService.record`

method · [บรรทัด 10](../../../../../../backend/src/modules/audit-logs/audit-logs.service.ts#L10)

```ts
async record(entry: { actor: string | null; action: string; entityType: string; entityId?: string | null; detail?: object; ip?: string | null; })
```
