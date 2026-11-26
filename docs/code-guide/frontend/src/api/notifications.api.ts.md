# `frontend/src/api/notifications.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/notifications.api.ts`](../../../../../frontend/src/api/notifications.api.ts) · 26 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API กระดิ่งแจ้งเตือน: รายการ / อ่านแล้ว / อ่านทั้งหมด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/notification.ts`](../types/notification.ts.md) — `BellNotification`, `NotificationList`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`, `post`
- [`frontend/src/api/status-codes.ts`](status-codes.ts.md) — `withThaiStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `listNotifications`

ฟังก์ชัน · export · [บรรทัด 8](../../../../../frontend/src/api/notifications.api.ts#L8)

```ts
export async function listNotifications(): Promise<NotificationList>
```

แจ้งเตือนในกระดิ่ง (ล่าสุด 50 รายการ + จำนวนที่ยังไม่อ่าน)

### `markNotificationRead`

ฟังก์ชัน · export · [บรรทัด 17](../../../../../frontend/src/api/notifications.api.ts#L17)

```ts
export async function markNotificationRead(id: string): Promise<void>
```

### `markAllNotificationsRead`

ฟังก์ชัน · export · [บรรทัด 22](../../../../../frontend/src/api/notifications.api.ts#L22)

```ts
export async function markAllNotificationsRead(): Promise<void>
```
