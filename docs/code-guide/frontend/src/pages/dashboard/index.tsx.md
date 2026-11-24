# `frontend/src/pages/dashboard/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/dashboard/`](README.md) · ไฟล์จริง: [`frontend/src/pages/dashboard/index.tsx`](../../../../../../frontend/src/pages/dashboard/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า Dashboard (สรุปตัวเลขและกราฟ) — ยังเป็นโครงว่าง

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** Dashboard: สรุปอุปกรณ์ / ครบกำหนด / เกินกำหนด / งานซ่อมค้าง + กราฟ */
```

คอมเมนต์: สิ่งที่หน้าจะแสดง (จำนวนอุปกรณ์ ครบกำหนด เกินกำหนด งานซ่อมค้าง กราฟ)

**บรรทัด 2**

```tsx
export default function Dashboard() {
```

ประกาศหน้า Dashboard

**บรรทัด 3–6**

```tsx
  /** โหลดตัวเลขสรุป */
  function loadSummary() {
    // TODO
  }
```

loadSummary — โหลดตัวเลขสรุป: ยังไม่ได้ทำ

**บรรทัด 8–11**

```tsx
  /** โหลดกราฟ */
  function loadCharts() {
    // TODO
  }
```

loadCharts — โหลดกราฟ: ยังไม่ได้ทำ

**บรรทัด 13**

```tsx
  void [loadSummary, loadCharts]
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
