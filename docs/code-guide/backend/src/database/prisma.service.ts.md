# `backend/src/database/prisma.service.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/database/`](README.md) · ไฟล์จริง: [`backend/src/database/prisma.service.ts`](../../../../../backend/src/database/prisma.service.ts) · 23 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวเชื่อมต่อ PostgreSQL (Prisma Client) — เปิดการเชื่อมต่อตอนเริ่ม และปิดตอนระบบหยุด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- `../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../prisma/schema.prisma.md) — `PrismaClient`
- [`backend/src/config/app.config.ts`](../config/app.config.ts.md) — `appConfig`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@prisma/adapter-pg`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/guards/auth.guard.ts`](../common/guards/auth.guard.ts.md)
- [`backend/src/database/database.module.ts`](database.module.ts.md)
- [`backend/src/modules/attachments/attachments.repository.ts`](../modules/attachments/attachments.repository.ts.md)
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../modules/audit-logs/audit-logs.service.ts.md)
- [`backend/src/modules/dashboard/dashboard.service.ts`](../modules/dashboard/dashboard.service.ts.md)
- [`backend/src/modules/equipment/equipment.repository.ts`](../modules/equipment/equipment.repository.ts.md)
- [`backend/src/modules/health/health.service.ts`](../modules/health/health.service.ts.md)
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](../modules/inspection-occurrences/auto-confirm.service.ts.md)
- [`backend/src/modules/inspection-occurrences/records.repository.ts`](../modules/inspection-occurrences/records.repository.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../modules/inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../modules/inspection-occurrences/recurrence.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../modules/inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/notifications/notification-generator.service.ts`](../modules/notifications/notification-generator.service.ts.md)
- [`backend/src/modules/notifications/notification-rules.service.ts`](../modules/notifications/notification-rules.service.ts.md)
- [`backend/src/modules/notifications/notifications.service.ts`](../modules/notifications/notifications.service.ts.md)
- [`backend/src/modules/outbox/outbox.service.ts`](../modules/outbox/outbox.service.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](../modules/reports/reports.service.ts.md)
- [`backend/src/modules/roles-permissions/permissions.service.ts`](../modules/roles-permissions/permissions.service.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../modules/roles-permissions/roles-permissions.service.ts.md)
- [`backend/src/modules/users/users.repository.ts`](../modules/users/users.repository.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../modules/work-orders/work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PrismaService`

Service / Provider · export · [บรรทัด 7](../../../../../backend/src/database/prisma.service.ts#L7)

```ts
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy
```

Prisma Client (เชื่อม PostgreSQL ผ่าน @prisma/adapter-pg) — ใช้ร่วมกันทั้ง API และ Worker

#### `PrismaService.onModuleInit`

method · [บรรทัด 14](../../../../../backend/src/database/prisma.service.ts#L14)

```ts
async onModuleInit()
```

เชื่อมต่อฐานข้อมูลตอนเริ่ม

#### `PrismaService.onModuleDestroy`

method · [บรรทัด 19](../../../../../backend/src/database/prisma.service.ts#L19)

```ts
async onModuleDestroy()
```

ปิดการเชื่อมต่อ
