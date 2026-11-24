# `frontend/src/pages/work-orders/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/work-orders/`](README.md) · ไฟล์จริง: [`frontend/src/pages/work-orders/index.tsx`](../../../../../../frontend/src/pages/work-orders/index.tsx)

## ไฟล์นี้ทำอะไร

หน้ารายการงานซ่อม (Work Order) — ยังเป็นโครงว่าง

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** Work Order: รายการ / กรองตามสถานะ / มอบหมาย */
```

คอมเมนต์

**บรรทัด 2**

```tsx
export default function WorkOrders() {
```

ประกาศหน้า WorkOrders

**บรรทัด 3–6**

```tsx
  /** แจ้งซ่อม */
  function openCreate() {
    // TODO
  }
```

openCreate — แจ้งซ่อม: ยังไม่ได้ทำ

**บรรทัด 8–11**

```tsx
  /** รายละเอียด */
  function openDetail(id: string) {
    // TODO
  }
```

openDetail — เปิดรายละเอียด: ยังไม่ได้ทำ

**บรรทัด 13**

```tsx
  void [openCreate, openDetail]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 14**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 15**

```tsx
}
```

ปิดหน้า
