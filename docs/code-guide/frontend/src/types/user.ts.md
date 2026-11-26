# `frontend/src/types/user.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/user.ts`](../../../../../frontend/src/types/user.ts) · 24 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลบัญชีผู้ใช้ บทบาท และกลุ่มบัญชีในหน้าจัดการ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/permission.ts`](permission.ts.md) — `Permission`
- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `Role`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/auth.api.ts`](../api/auth.api.ts.md)
- [`frontend/src/api/profile.api.ts`](../api/profile.api.ts.md)
- [`frontend/src/api/settings.api.ts`](../api/settings.api.ts.md)
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md)
- [`frontend/src/constants/manage.ts`](../constants/manage.ts.md)
- [`frontend/src/context/AuthContext.tsx`](../context/AuthContext.tsx.md)
- [`frontend/src/context/auth-context.ts`](../context/auth-context.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/settings/NotificationRules.tsx`](../pages/settings/NotificationRules.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)
- [`frontend/src/types/permission.ts`](permission.ts.md)
- [`frontend/src/types/work-order.ts`](work-order.ts.md)
- [`frontend/src/utils/labels.ts`](../utils/labels.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Role`

ส่งต่อ (re-export) · export · [บรรทัด 4](../../../../../frontend/src/types/user.ts#L4)

```ts
export type { Role } from '@bms/shared'
```

บทบาทผู้ใช้ (ตรงกับ enum Role ของ backend — ADR-0002)

### `ManageKind`

ชนิดข้อมูล (type) · export · [บรรทัด 8](../../../../../frontend/src/types/user.ts#L8)

```ts
export type ManageKind = 'admin' | 'technician' | 'viewer'
```

กลุ่มบัญชีในหน้าจัดการบัญชี: admin = Super Admin + Admin

### `User`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../frontend/src/types/user.ts#L11)

```ts
export interface User {
```

บัญชีผู้ใช้
