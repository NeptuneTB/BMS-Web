# `frontend/src/pages/manage-user/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/manage-user/index.tsx`](../../../../../../../frontend/src/pages/manage-user/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าจัดการบัญชีผู้ใช้ทั่วไป (Viewer) — เรียกหน้าจัดการบัญชีกลาง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import ManageAccountsPage from '../manage/ManageAccountsPage'
```

ดึงหน้าจัดการบัญชีกลาง

**บรรทัด 16**

```tsx
/** หน้าจัดการบัญชี (user) */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function ManageUser() {
```

ประกาศหน้า ManageUser

**บรรทัด 18**

```tsx
  return <ManageAccountsPage kind="viewer" />
```

แสดงหน้าจัดการบัญชี กลุ่ม viewer

**บรรทัด 19**

```tsx
}
```

ปิดหน้า
