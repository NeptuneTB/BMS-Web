# `frontend/src/config/routes.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/config/`](README.md) · ไฟล์จริง: [`frontend/src/config/routes.ts`](../../../../../frontend/src/config/routes.ts) · 40 บรรทัด

## ไฟล์นี้ทำอะไร

path ของทุกหน้า และฟังก์ชันสร้างลิงก์ที่เปิดแผงรายละเอียดของอุปกรณ์ / รายการ / Work Order

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/device.ts`](../types/device.ts.md) — `DeviceCategory`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/app/router/routes.tsx`](../app/router/routes.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/layout/AppLayout.tsx`](../components/layout/AppLayout.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../components/layout/ProfileMenu.tsx.md)
- [`frontend/src/components/layout/Sidebar.tsx`](../components/layout/Sidebar.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../pages/home/index.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../pages/my-account/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ROUTES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 4](../../../../../frontend/src/config/routes.ts#L4)

```ts
export const ROUTES = {
```

path ของทุกหน้า

### `RouteKey`

ชนิดข้อมูล (type) · export · [บรรทัด 25](../../../../../frontend/src/config/routes.ts#L25)

```ts
export type RouteKey = keyof typeof ROUTES
```

### `devicePath`

ฟังก์ชัน · export · [บรรทัด 28](../../../../../frontend/src/config/routes.ts#L28)

```ts
export function devicePath(cat: DeviceCategory, deviceId?: string, recordId?: string)
```

path หน้าหมวดอุปกรณ์ + เปิดแผงรายละเอียดของอุปกรณ์/รายการ (?device=&record=)

### `workOrderPath`

ฟังก์ชัน · export · [บรรทัด 37](../../../../../frontend/src/config/routes.ts#L37)

```ts
export function workOrderPath(id?: string)
```

path หน้า Work Order + เปิดแผงรายละเอียด (?id=)
