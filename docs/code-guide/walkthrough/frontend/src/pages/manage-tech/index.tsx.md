# `frontend/src/pages/manage-tech/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/manage-tech/index.tsx`](../../../../../../../frontend/src/pages/manage-tech/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าจัดการบัญชีช่าง (Technician) — เรียกหน้าจัดการบัญชีกลาง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import ManageAccountsPage from '../manage/ManageAccountsPage'
```

ดึงหน้าจัดการบัญชีกลาง

**บรรทัด 16**

```tsx
/** หน้าจัดการบัญชี (tech) */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function ManageTech() {
```

ประกาศหน้า ManageTech

**บรรทัด 18**

```tsx
  return <ManageAccountsPage kind="technician" />
```

แสดงหน้าจัดการบัญชี กลุ่ม technician

**บรรทัด 19**

```tsx
}
```

ปิดหน้า
