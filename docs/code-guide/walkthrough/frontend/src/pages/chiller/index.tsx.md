# `frontend/src/pages/chiller/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/chiller/index.tsx`](../../../../../../../frontend/src/pages/chiller/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้า Chiller — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด chiller

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import CategoryPage from '../category/CategoryPage'
```

ดึงหน้ารายการหมวด

**บรรทัด 16**

```tsx
/** หน้า Chiller */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function Chiller() {
```

ประกาศหน้า Chiller

**บรรทัด 18**

```tsx
  return <CategoryPage cat="chiller" />
```

แสดงหน้ารายการหมวด ระบุหมวด chiller

**บรรทัด 19**

```tsx
}
```

ปิดหน้า
