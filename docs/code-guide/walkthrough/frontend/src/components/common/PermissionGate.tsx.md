# `frontend/src/components/common/PermissionGate.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/common/PermissionGate.tsx`](../../../../../../../frontend/src/components/common/PermissionGate.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงตัวแสดงเนื้อหาเฉพาะเมื่อผู้ใช้มีสิทธิ์ — ยังไม่ได้ทำ (ปัจจุบันแต่ละหน้าใช้ usePermission ตรง ๆ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type PermissionGateProps = {
  permission: string
  children?: React.ReactNode
}
```

รับค่า permission (ชื่อสิทธิ์) และ children (เนื้อหา)

**บรรทัด 15**

```tsx
/** แสดง children เมื่อมี permission */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function PermissionGate(_props: PermissionGateProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 17**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 18**

```tsx
}
```

ปิดชิ้นส่วน
