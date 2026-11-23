# `frontend/src/pages/reports/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/reports/index.tsx`](../../../../../../../frontend/src/pages/reports/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้ารายงานและ Export เป็นไฟล์ — ยังเป็นโครงว่าง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```tsx
/** รายงาน + Export PDF / Excel */
```

คอมเมนต์

**บรรทัด 12**

```tsx
export default function Reports() {
```

ประกาศหน้า Reports

**บรรทัด 13–16**

```tsx
  /** ดูรายงาน */
  function runReport(type: string) {
    // TODO
  }
```

runReport — ดูรายงาน: ยังไม่ได้ทำ

**บรรทัด 18–21**

```tsx
  /** Export */
  function exportReport(type: string, format: string) {
    // TODO
  }
```

exportReport — ส่งออกเป็นไฟล์: ยังไม่ได้ทำ

**บรรทัด 23**

```tsx
  void [runReport, exportReport]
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
