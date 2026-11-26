# `frontend/src/hooks/useToast.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useToast.ts`](../../../../../frontend/src/hooks/useToast.ts) · 43 บรรทัด

## ไฟล์นี้ทำอะไร

toast() — แสดงข้อความแจ้งชั่วคราว (หายเองใน 3 วินาที) และตัวอ่านรายการ toast

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../components/detail/AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../components/detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../components/detail/ScheduleChangeDialog.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/Toast.tsx`](../components/ui/Toast.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../pages/my-account/ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../pages/reports/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/settings/NotificationRules.tsx`](../pages/settings/NotificationRules.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ToastType`

ชนิดข้อมูล (type) · export · [บรรทัด 3](../../../../../frontend/src/hooks/useToast.ts#L3)

```ts
export type ToastType = 'ok' | 'err'
```

### `ToastItem`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../frontend/src/hooks/useToast.ts#L4)

```ts
export interface ToastItem {
```

### `emit`

ฟังก์ชัน · [บรรทัด 14](../../../../../frontend/src/hooks/useToast.ts#L14)

```ts
const emit = () => listeners.forEach((l) => l())
```

### `update`

ฟังก์ชัน · [บรรทัด 15](../../../../../frontend/src/hooks/useToast.ts#L15)

```ts
const update = (next: ToastItem[]) => {
```

### `toast`

ฟังก์ชัน · export · [บรรทัด 21](../../../../../frontend/src/hooks/useToast.ts#L21)

```ts
export function toast(message: string, type: ToastType = 'ok')
```

แสดงข้อความแจ้งเตือนชั่วคราว (หายเองใน 3 วินาที)

### `useToastItems`

ฟังก์ชัน · export · [บรรทัด 29](../../../../../frontend/src/hooks/useToast.ts#L29)

```ts
export function useToastItems()
```

อ่านรายการ toast ปัจจุบัน (ใช้ใน <ToastHost />)

### `useToast`

ฟังก์ชัน · export · [บรรทัด 40](../../../../../frontend/src/hooks/useToast.ts#L40)

```ts
export function useToast()
```

แสดงข้อความแจ้งเตือนชั่วคราว (toast)
