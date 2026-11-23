# `frontend/src/components/ui/StatusBadge.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/StatusBadge.tsx`](../../../../../../../frontend/src/components/ui/StatusBadge.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ป้ายสีแสดงสถานะงาน (เช่น รอดำเนินการ / เสร็จสิ้น)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import { STATUS_CLASS } from '../../constants/status'
```

ดึงตารางจับคู่สถานะกับสี

**บรรทัด 18**

```tsx
import type { RecordStatus } from '../../types/record'
```

ดึงนิยามสถานะงาน

**บรรทัด 20–22**

```tsx
type StatusBadgeProps = {
  status?: RecordStatus
}
```

รับค่า status (ไม่บังคับ)

**บรรทัด 24**

```tsx
/** ป้ายสถานะงาน */
```

คอมเมนต์

**บรรทัด 25**

```tsx
export default function StatusBadge({ status }: StatusBadgeProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 26**

```tsx
  return <span className={`badge ${status ? STATUS_CLASS[status] : ''}`}>{status || '—'}</span>
```

วาดป้าย: ใช้สไตล์ badge + สีตามสถานะ แสดงชื่อสถานะ (ถ้าไม่มีสถานะ แสดงขีด —)

**บรรทัด 27**

```tsx
}
```

ปิดชิ้นส่วน
