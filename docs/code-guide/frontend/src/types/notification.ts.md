# `frontend/src/types/notification.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/notification.ts`](../../../../../frontend/src/types/notification.ts) · 55 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลแจ้งเตือน: งานที่กำลังจะมาถึง, แจ้งเตือนในกระดิ่ง, กฎแจ้งเตือน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/device.ts`](device.ts.md) — `Device`
- [`frontend/src/types/record.ts`](record.ts.md) — `RecordStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/notifications.api.ts`](../api/notifications.api.ts.md)
- [`frontend/src/api/settings.api.ts`](../api/settings.api.ts.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/settings/NotificationRules.tsx`](../pages/settings/NotificationRules.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NotificationItem`

ชนิดข้อมูล (type) · export · [บรรทัด 5](../../../../../frontend/src/types/notification.ts#L5)

```ts
export interface NotificationItem {
```

งานที่กำลังจะมาถึง (Home)

### `NotificationType`

ชนิดข้อมูล (type) · export · [บรรทัด 15](../../../../../frontend/src/types/notification.ts#L15)

```ts
export type NotificationType =
```

ชนิดแจ้งเตือน (ตรงกับ backend NotificationType)

### `BellNotification`

ชนิดข้อมูล (type) · export · [บรรทัด 26](../../../../../frontend/src/types/notification.ts#L26)

```ts
export interface BellNotification {
```

แจ้งเตือนในกระดิ่ง (ตาราง notifications)

### `NotificationList`

ชนิดข้อมูล (type) · export · [บรรทัด 37](../../../../../frontend/src/types/notification.ts#L37)

```ts
export interface NotificationList {
```

### `NotificationRule`

ชนิดข้อมูล (type) · export · [บรรทัด 43](../../../../../frontend/src/types/notification.ts#L43)

```ts
export interface NotificationRule {
```

กฎแจ้งเตือน (Settings)
