# `frontend/src/pages/work-orders/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/work-orders/index.tsx`](../../../../../../../frontend/src/pages/work-orders/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้ารายการงานซ่อม (Work Order) — ยังเป็นโครงว่าง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```tsx
/** Work Order: รายการ / กรองตามสถานะ / มอบหมาย */
```

คอมเมนต์

**บรรทัด 12**

```tsx
export default function WorkOrders() {
```

ประกาศหน้า WorkOrders

**บรรทัด 13–16**

```tsx
  /** แจ้งซ่อม */
  function openCreate() {
    // TODO
  }
```

openCreate — แจ้งซ่อม: ยังไม่ได้ทำ

**บรรทัด 18–21**

```tsx
  /** รายละเอียด */
  function openDetail(id: string) {
    // TODO
  }
```

openDetail — เปิดรายละเอียด: ยังไม่ได้ทำ

**บรรทัด 23**

```tsx
  void [openCreate, openDetail]
```

แตะชื่อฟังก์ชันกันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 24**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 25**

```tsx
}
```

ปิดหน้า
