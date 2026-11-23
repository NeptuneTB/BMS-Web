# `frontend/src/components/common/PageHeader.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/common/PageHeader.tsx`](../../../../../../../frontend/src/components/common/PageHeader.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงหัวหน้าเพจ (ชื่อหน้า + ปุ่ม) สำหรับหน้าตาม architecture — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–13**

```tsx
type PageHeaderProps = {
  title: string
  actions?: React.ReactNode
}
```

รับค่า title (ชื่อหน้า) และ actions (ปุ่มด้านขวา)

**บรรทัด 15**

```tsx
/** หัวหน้าเพจ + breadcrumb + actions */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function PageHeader(_props: PageHeaderProps) {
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
