# `frontend/src/pages/ups/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/ups/index.tsx`](../../../../../../../frontend/src/pages/ups/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้า UPS — แค่เรียกหน้ารายการหมวด (CategoryPage) พร้อมบอกว่าเป็นหมวด ups

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import CategoryPage from '../category/CategoryPage'
```

ดึงหน้ารายการหมวด

**บรรทัด 16**

```tsx
/** หน้า Ups */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function Ups() {
```

ประกาศหน้า Ups

**บรรทัด 18**

```tsx
  return <CategoryPage cat="ups" />
```

แสดงหน้ารายการหมวด ระบุหมวด ups

**บรรทัด 19**

```tsx
}
```

ปิดหน้า
