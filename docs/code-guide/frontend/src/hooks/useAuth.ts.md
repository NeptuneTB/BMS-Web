# `frontend/src/hooks/useAuth.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useAuth.ts`](../../../../../frontend/src/hooks/useAuth.ts) · 10 บรรทัด

## ไฟล์นี้ทำอะไร

useAuth() — อ่านบัญชีที่ล็อกอินอยู่ และ login / logout

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/context/auth-context.ts`](../context/auth-context.ts.md) — `AuthContext`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../components/layout/ProfileMenu.tsx.md)
- [`frontend/src/hooks/usePermission.ts`](usePermission.ts.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../pages/my-account/index.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `useAuth`

ฟังก์ชัน · export · [บรรทัด 5](../../../../../frontend/src/hooks/useAuth.ts#L5)

```ts
export function useAuth()
```

ใช้ AuthContext
