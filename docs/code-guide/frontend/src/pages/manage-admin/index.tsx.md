# `frontend/src/pages/manage-admin/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/manage-admin/`](README.md) · ไฟล์จริง: [`frontend/src/pages/manage-admin/index.tsx`](../../../../../../frontend/src/pages/manage-admin/index.tsx)

## ไฟล์นี้ทำอะไร

หน้าจัดการบัญชีกลุ่ม Admin (Super Admin + Admin) — เรียกหน้าจัดการบัญชีกลาง

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../manage/ManageAccountsPage.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import ManageAccountsPage from '../manage/ManageAccountsPage'
```

ดึงหน้าจัดการบัญชีกลาง

**บรรทัด 3**

```tsx
/** หน้าจัดการบัญชี (admin) */
```

คอมเมนต์

**บรรทัด 4**

```tsx
export default function ManageAdmin() {
```

ประกาศหน้า ManageAdmin

**บรรทัด 5**

```tsx
  return <ManageAccountsPage kind="admin" />
```

แสดงหน้าจัดการบัญชี กลุ่ม admin

**บรรทัด 6**

```tsx
}
```

ปิดหน้า
