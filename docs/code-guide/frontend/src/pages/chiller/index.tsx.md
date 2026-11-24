# `frontend/src/pages/chiller/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/chiller/`](README.md) · ไฟล์จริง: [`frontend/src/pages/chiller/index.tsx`](../../../../../../frontend/src/pages/chiller/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า Chiller — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด chiller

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
/** หน้า Chiller */
```

คอมเมนต์

**บรรทัด 4**

```tsx
export default function Chiller() {
```

ประกาศหน้า Chiller

**บรรทัด 5**

```tsx
  return <CategoryPage cat="chiller" />
```

แสดงหน้ารายการหมวด ระบุหมวด chiller

**บรรทัด 6**

```tsx
}
```

ปิดหน้า
