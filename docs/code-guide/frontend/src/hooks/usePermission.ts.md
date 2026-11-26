# `frontend/src/hooks/usePermission.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/usePermission.ts`](../../../../../frontend/src/hooks/usePermission.ts) · 47 บรรทัด

## ไฟล์นี้ทำอะไร

usePermission() — ตรวจสิทธิ์ของผู้ใช้ปัจจุบันเพื่อซ่อน / แสดงเมนูและปุ่ม (backend ตรวจซ้ำทุกครั้ง)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/types/permission.ts`](../types/permission.ts.md) — `DEFAULT_PERMISSIONS`, `Permission`
- [`frontend/src/hooks/useAuth.ts`](useAuth.ts.md) — `useAuth`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/Sidebar.tsx`](../components/layout/Sidebar.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/settings/index.tsx`](../pages/settings/index.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `usePermission`

ฟังก์ชัน · export · [บรรทัด 9](../../../../../frontend/src/hooks/usePermission.ts#L9)

```ts
export function usePermission()
```

สิทธิ์ของผู้ใช้ปัจจุบัน — ใช้ซ่อน/แสดงเมนูและปุ่มเพื่อ UX เท่านั้น (backend ตรวจซ้ำทุกครั้ง)
ระบบจริง: สิทธิ์มากับบัญชีจาก backend (ตาราง role_permissions — Super Admin ปรับได้ที่ Settings)

#### `usePermission › has`

ฟังก์ชันย่อย · [บรรทัด 13](../../../../../frontend/src/hooks/usePermission.ts#L13)

```ts
const has = (...p: Permission[]) => all || p.some((x) => perms.has(x))
```

### `PermissionKey`

ชนิดข้อมูล (type) · export · [บรรทัด 46](../../../../../frontend/src/hooks/usePermission.ts#L46)

```ts
export type PermissionKey = Exclude<keyof ReturnType<typeof usePermission>, 'has'>
```
