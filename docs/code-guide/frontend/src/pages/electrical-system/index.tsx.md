# `frontend/src/pages/electrical-system/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/electrical-system/`](README.md) · ไฟล์จริง: [`frontend/src/pages/electrical-system/index.tsx`](../../../../../../frontend/src/pages/electrical-system/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า Electrical System — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด electrical

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/pages/category/CategoryPage.tsx`](../category/CategoryPage.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import CategoryPage from '../category/CategoryPage'
```

ดึงหน้ารายการหมวด

**บรรทัด 3**

```tsx
/** หน้า ElectricalSystem */
```

คอมเมนต์

**บรรทัด 4**

```tsx
export default function ElectricalSystem() {
```

ประกาศหน้า ElectricalSystem

**บรรทัด 5**

```tsx
  return <CategoryPage cat="electrical" />
```

แสดงหน้ารายการหมวด ระบุหมวด electrical

**บรรทัด 6**

```tsx
}
```

ปิดหน้า
