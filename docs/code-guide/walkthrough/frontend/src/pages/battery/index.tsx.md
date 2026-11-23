# `frontend/src/pages/battery/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/battery/index.tsx`](../../../../../../../frontend/src/pages/battery/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้า Battery — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด battery

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import CategoryPage from '../category/CategoryPage'
```

ดึงหน้ารายการหมวด

**บรรทัด 16**

```tsx
/** หน้า Battery */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function Battery() {
```

ประกาศหน้า Battery

**บรรทัด 18**

```tsx
  return <CategoryPage cat="battery" />
```

แสดงหน้ารายการหมวด ระบุหมวด battery

**บรรทัด 19**

```tsx
}
```

ปิดหน้า
