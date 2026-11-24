# `frontend/src/pages/battery/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/battery/`](README.md) · ไฟล์จริง: [`frontend/src/pages/battery/index.tsx`](../../../../../../frontend/src/pages/battery/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า Battery — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด battery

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
/** หน้า Battery */
```

คอมเมนต์

**บรรทัด 4**

```tsx
export default function Battery() {
```

ประกาศหน้า Battery

**บรรทัด 5**

```tsx
  return <CategoryPage cat="battery" />
```

แสดงหน้ารายการหมวด ระบุหมวด battery

**บรรทัด 6**

```tsx
}
```

ปิดหน้า
