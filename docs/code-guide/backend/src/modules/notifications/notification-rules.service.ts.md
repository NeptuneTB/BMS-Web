# `backend/src/modules/notifications/notification-rules.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notification-rules.service.ts`](../../../../../../backend/src/modules/notifications/notification-rules.service.ts) · 73 บรรทัด

## ไฟล์นี้ทำอะไร

อ่าน / แก้กฎแจ้งเตือน (หนึ่งแถวต่อชนิด)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/enums/notification-type.enum.ts`](../../common/enums/notification-type.enum.ts.md) — `NotificationType`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/notifications/dto/notification-rule.dto.ts`](dto/notification-rule.dto.ts.md) — `UpdateNotificationRuleDto`
- [`backend/src/modules/notifications/notification-rules.meta.ts`](notification-rules.meta.ts.md) — `RULE_META`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notification-generator.service.ts`](notification-generator.service.ts.md)
- [`backend/src/modules/notifications/notifications.controller.ts`](notifications.controller.ts.md)
- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)
- [`backend/src/worker/worker.module.ts`](../../worker/worker.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NotificationRulesService`

Service / Provider · export · [บรรทัด 10](../../../../../../backend/src/modules/notifications/notification-rules.service.ts#L10)

```ts
export class NotificationRulesService
```

กฎแจ้งเตือน (Settings) — หนึ่งแถวต่อชนิด ใส่ค่าตั้งต้นไว้ใน migration

#### `NotificationRulesService.list`

method · [บรรทัด 17](../../../../../../backend/src/modules/notifications/notification-rules.service.ts#L17)

```ts
async list()
```

#### `NotificationRulesService.get`

method · [บรรทัด 35](../../../../../../backend/src/modules/notifications/notification-rules.service.ts#L35)

```ts
get(type: NotificationType)
```

กฎของชนิดนี้ (null = ไม่มีแถว = ปิด)

#### `NotificationRulesService.update`

method · [บรรทัด 39](../../../../../../backend/src/modules/notifications/notification-rules.service.ts#L39)

```ts
async update(type: string, dto: UpdateNotificationRuleDto, actor: AuthUser)
```
