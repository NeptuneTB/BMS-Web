# `frontend/src/constants/manage.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/manage.ts`](../../../../../frontend/src/constants/manage.ts) · 15 บรรทัด

## ไฟล์นี้ทำอะไร

ค่าของหน้าจัดการบัญชีแต่ละกลุ่ม (ชื่อหน้า บทบาทในกลุ่ม) และชื่อบทบาทแบบสั้น

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `ManageKind`, `Role`
- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `ROLE_NAME`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/settings/NotificationRules.tsx`](../pages/settings/NotificationRules.tsx.md)
- [`frontend/src/pages/settings/RolesPermissions.tsx`](../pages/settings/RolesPermissions.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `MANAGE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 4](../../../../../frontend/src/constants/manage.ts#L4)

```ts
export const MANAGE: Record<ManageKind, { title: string; singular: string; roles: Role[] }> = {
```

หน้าจัดการบัญชีแต่ละกลุ่ม: ชื่อหน้า / ชื่อเรียก / บทบาทที่อยู่ในกลุ่ม

### `ROLE_NAME`

ส่งต่อ (re-export) · export · [บรรทัด 11](../../../../../frontend/src/constants/manage.ts#L11)

```ts
export { ROLE_NAME } from '@bms/shared'
```

ชื่อบทบาทแบบสั้น

### `isAdminRole`

ฟังก์ชัน · export · [บรรทัด 14](../../../../../frontend/src/constants/manage.ts#L14)

```ts
export const isAdminRole = (r?: Role) => r === 'SUPER_ADMIN' || r === 'ADMIN'
```

Super Admin หรือ Admin
