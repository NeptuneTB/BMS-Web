# `frontend/src/pages/electrical-system/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/electrical-system/index.tsx`](../../../../../../../frontend/src/pages/electrical-system/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้า Electrical System — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด electrical

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import CategoryPage from '../category/CategoryPage'
```

ดึงหน้ารายการหมวด

**บรรทัด 16**

```tsx
/** หน้า ElectricalSystem */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function ElectricalSystem() {
```

ประกาศหน้า ElectricalSystem

**บรรทัด 18**

```tsx
  return <CategoryPage cat="electrical" />
```

แสดงหน้ารายการหมวด ระบุหมวด electrical

**บรรทัด 19**

```tsx
}
```

ปิดหน้า
