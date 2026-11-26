# `frontend/src/components/layout/NotificationBell.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/NotificationBell.tsx`](../../../../../../frontend/src/components/layout/NotificationBell.tsx) · 89 บรรทัด

## ไฟล์นี้ทำอะไร

กระดิ่งแจ้งเตือนบนแถบบน: จำนวนที่ยังไม่อ่าน, รายการแจ้งเตือน (โหลดใหม่เป็นระยะ), คลิกเพื่อเปิดงาน, อ่านทั้งหมด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/notifications.api.ts`](../../api/notifications.api.ts.md) — `listNotifications`, `markAllNotificationsRead`, `markNotificationRead`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `devicePath`, `workOrderPath`
- [`frontend/src/types/notification.ts`](../../types/notification.ts.md) — `BellNotification`
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/ui/PopupMenu.tsx`](../ui/PopupMenu.tsx.md) — `PopupMenu`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/Topbar.tsx`](Topbar.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ago`

ฟังก์ชัน · [บรรทัด 12](../../../../../../frontend/src/components/layout/NotificationBell.tsx#L12)

```tsx
function ago(ms: number)
```

เวลาที่แจ้ง เช่น "5 นาทีที่แล้ว"

### `kindClass`

ฟังก์ชัน · [บรรทัด 22](../../../../../../frontend/src/components/layout/NotificationBell.tsx#L22)

```tsx
function kindClass(n: BellNotification)
```

สีขอบซ้ายตามชนิด

### `NotificationBell`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 30](../../../../../../frontend/src/components/layout/NotificationBell.tsx#L30)

```tsx
export default function NotificationBell()
```

กระดิ่งแจ้งเตือน — แสดงรวมทั้งหมดทุกหน้า (ตามกฎแจ้งเตือนที่ Admin ตั้งไว้)

#### `NotificationBell › reload`

ฟังก์ชันย่อย · [บรรทัด 42](../../../../../../frontend/src/components/layout/NotificationBell.tsx#L42)

```tsx
const reload = () => qc.invalidateQueries({ queryKey: queryKeys.notifications })
```

#### `NotificationBell › open`

ฟังก์ชันย่อย · [บรรทัด 45](../../../../../../frontend/src/components/layout/NotificationBell.tsx#L45)

```tsx
function open(n: BellNotification)
```

เปิดรายการ / Work Order จากแจ้งเตือน และทำเครื่องหมายว่าอ่านแล้ว

#### `NotificationBell › readAll`

ฟังก์ชันย่อย · [บรรทัด 52](../../../../../../frontend/src/components/layout/NotificationBell.tsx#L52)

```tsx
async function readAll()
```
