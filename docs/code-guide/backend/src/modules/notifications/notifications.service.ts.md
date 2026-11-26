# `backend/src/modules/notifications/notifications.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notifications.service.ts`](../../../../../../backend/src/modules/notifications/notifications.service.ts) · 81 บรรทัด

## ไฟล์นี้ทำอะไร

อ่านแจ้งเตือนของผู้ใช้ และทำเครื่องหมายว่าอ่านแล้ว

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `ymd`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment/equipment.repository.ts.md) — `toDevice`
- [`backend/src/modules/notifications/notification-generator.service.ts`](notification-generator.service.ts.md) — `NotificationGeneratorService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notifications.controller.ts`](notifications.controller.ts.md)
- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NotificationsService`

Service / Provider · export · [บรรทัด 11](../../../../../../backend/src/modules/notifications/notifications.service.ts#L11)

```ts
export class NotificationsService
```

กระดิ่งแจ้งเตือนของผู้ใช้ (ตาราง notifications — สร้างโดย Worker ตามกฎแจ้งเตือน)

#### `NotificationsService.list`

method · [บรรทัด 20](../../../../../../backend/src/modules/notifications/notifications.service.ts#L20)

```ts
async list(user: AuthUser)
```

#### `NotificationsService.markRead`

method · [บรรทัด 61](../../../../../../backend/src/modules/notifications/notifications.service.ts#L61)

```ts
async markRead(id: string, user: AuthUser)
```

#### `NotificationsService.markAllRead`

method · [บรรทัด 74](../../../../../../backend/src/modules/notifications/notifications.service.ts#L74)

```ts
async markAllRead(user: AuthUser)
```
