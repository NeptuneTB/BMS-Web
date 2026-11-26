# `frontend/src/api/query-keys.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/query-keys.ts`](../../../../../frontend/src/api/query-keys.ts) · 16 บรรทัด

## ไฟล์นี้ทำอะไร

ชื่อกลางของข้อมูลที่ TanStack Query เก็บไว้ (ใช้สั่งโหลดใหม่หลังแก้ข้อมูล)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/hooks/useClientConfig.ts`](../hooks/useClientConfig.ts.md)
- [`frontend/src/pages/category/CategoryPage.tsx`](../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../pages/home/index.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../pages/my-request/index.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../pages/reports/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/settings/NotificationRules.tsx`](../pages/settings/NotificationRules.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `queryKeys`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../frontend/src/api/query-keys.ts#L2)

```ts
export const queryKeys = {
```

key กลางของ TanStack Query (กัน key ชนกัน / invalidate ง่าย)
