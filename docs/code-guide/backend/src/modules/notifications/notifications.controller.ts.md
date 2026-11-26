# `backend/src/modules/notifications/notifications.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notifications.controller.ts`](../../../../../../backend/src/modules/notifications/notifications.controller.ts) · 65 บรรทัด

## ไฟล์นี้ทำอะไร

API กระดิ่ง: รายการแจ้งเตือน + จำนวนที่ยังไม่อ่าน, อ่านแล้ว / อ่านทั้งหมด, และ API กฎแจ้งเตือน (Settings)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/notifications/dto/notification-rule.dto.ts`](dto/notification-rule.dto.ts.md) — `UpdateNotificationRuleDto`
- [`backend/src/modules/notifications/notification-rules.service.ts`](notification-rules.service.ts.md) — `NotificationRulesService`
- [`backend/src/modules/notifications/notifications.service.ts`](notifications.service.ts.md) — `NotificationsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NotificationsController`

Controller (รับคำขอ API) · export · [บรรทัด 20](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L20)

```ts
export class NotificationsController
```

กระดิ่งแจ้งเตือนของผู้ใช้ — แสดงแจ้งเตือนรวมทั้งหมด (ไม่กรองตามหน้า)

#### `NotificationsController.list`

method · [บรรทัด 26](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L26)

**API:** `GET /api/v1/notifications`

```ts
list(@CurrentUser() user: AuthUser)
```

{ unread, items } ล่าสุด 50 รายการ

#### `NotificationsController.readAll`

method · [บรรทัด 31](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L31)

**API:** `POST /api/v1/notifications/read-all`

```ts
readAll(@CurrentUser() user: AuthUser)
```

#### `NotificationsController.read`

method · [บรรทัด 37](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L37)

**API:** `POST /api/v1/notifications/:id/read`

```ts
read(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: AuthUser)
```

### `NotificationRulesController`

Controller (รับคำขอ API) · export · [บรรทัด 45](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L45)

```ts
export class NotificationRulesController
```

กฎแจ้งเตือน (Settings)

#### `NotificationRulesController.list`

method · [บรรทัด 51](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L51)

**API:** `GET /api/v1/notification-rules`

```ts
list()
```

#### `NotificationRulesController.update`

method · [บรรทัด 56](../../../../../../backend/src/modules/notifications/notifications.controller.ts#L56)

**API:** `PUT /api/v1/notification-rules/:type`

```ts
update( @Param('type') type: string, @Body() dto: UpdateNotificationRuleDto, @CurrentUser() user: AuthUser, )
```
