# `frontend/src/utils/labels.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/labels.ts`](../../../../../frontend/src/utils/labels.ts) · 20 บรรทัด

## ไฟล์นี้ทำอะไร

ชื่อแสดงผล: หมวด อุปกรณ์ บทบาท ชื่อ-นามสกุล

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`
- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `catLabel`, `devLabel`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../components/calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/AppLayout.tsx`](../components/layout/AppLayout.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../components/layout/ProfileMenu.tsx.md)
- [`frontend/src/components/ui/DeviceSelect.tsx`](../components/ui/DeviceSelect.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../pages/my-account/index.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../pages/my-request/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `catLabel, devLabel`

ส่งต่อ (re-export) · export · [บรรทัด 4](../../../../../frontend/src/utils/labels.ts#L4)

```ts
export { catLabel, devLabel } from '@bms/shared'
```

ชื่อหมวด / ชื่ออุปกรณ์ — ชุดเดียวกับรายงานของ backend (@bms/shared)

### `roleLabel`

ฟังก์ชัน · export · [บรรทัด 7](../../../../../frontend/src/utils/labels.ts#L7)

```ts
export function roleLabel(u: User | null)
```

ข้อความบทบาท

### `fullName`

ฟังก์ชัน · export · [บรรทัด 16](../../../../../frontend/src/utils/labels.ts#L16)

```ts
export function fullName(u: Pick<User, 'firstName' | 'lastName' | 'username'> | null)
```

ชื่อ-นามสกุล
