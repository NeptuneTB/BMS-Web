# `frontend/src/pages/ups/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/ups/`](README.md) · ไฟล์จริง: [`frontend/src/pages/ups/index.tsx`](../../../../../../frontend/src/pages/ups/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า UPS — แค่เรียกหน้ารายการหมวด (CategoryPage) พร้อมบอกว่าเป็นหมวด ups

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
/** หน้า Ups */
```

คอมเมนต์

**บรรทัด 4**

```tsx
export default function Ups() {
```

ประกาศหน้า Ups

**บรรทัด 5**

```tsx
  return <CategoryPage cat="ups" />
```

แสดงหน้ารายการหมวด ระบุหมวด ups

**บรรทัด 6**

```tsx
}
```

ปิดหน้า
