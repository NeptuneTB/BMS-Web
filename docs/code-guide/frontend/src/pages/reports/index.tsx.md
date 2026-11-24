# `frontend/src/pages/reports/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/reports/`](README.md) · ไฟล์จริง: [`frontend/src/pages/reports/index.tsx`](../../../../../../frontend/src/pages/reports/index.tsx)

## ไฟล์นี้ทำอะไร

หน้ารายงานและ Export เป็นไฟล์ — ยังเป็นโครงว่าง

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
/** รายงาน + Export PDF / Excel */
```

คอมเมนต์

**บรรทัด 2**

```tsx
export default function Reports() {
```

ประกาศหน้า Reports

**บรรทัด 3–6**

```tsx
  /** ดูรายงาน */
  function runReport(type: string) {
    // TODO
  }
```

runReport — ดูรายงาน: ยังไม่ได้ทำ

**บรรทัด 8–11**

```tsx
  /** Export */
  function exportReport(type: string, format: string) {
    // TODO
  }
```

exportReport — ส่งออกเป็นไฟล์: ยังไม่ได้ทำ

**บรรทัด 13**

```tsx
  void [runReport, exportReport]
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
