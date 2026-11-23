# `frontend/src/components/common/ErrorBoundary.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/common/ErrorBoundary.tsx`](../../../../../../../frontend/src/components/common/ErrorBoundary.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

โครงตัวกันหน้าเว็บพังทั้งหน้าเมื่อชิ้นส่วนใดเกิดข้อผิดพลาด — ยังไม่ได้ทำ ยังไม่มีใครเรียกใช้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10–12**

```tsx
type ErrorBoundaryProps = {
  children?: React.ReactNode
}
```

รับค่า children

**บรรทัด 14**

```tsx
/** จับ error ในหน้า */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function ErrorBoundary(_props: ErrorBoundaryProps) {
```

ประกาศชิ้นส่วน (ยังไม่ใช้ค่าที่รับมา)

**บรรทัด 16**

```tsx
  return null
```

ยังไม่แสดงอะไร

**บรรทัด 17**

```tsx
}
```

ปิดชิ้นส่วน
