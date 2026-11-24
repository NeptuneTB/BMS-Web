# `frontend/src/components/ui/StatusBadge.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/StatusBadge.tsx`](../../../../../../frontend/src/components/ui/StatusBadge.tsx)

## ไฟล์นี้ทำอะไร

ป้ายสีแสดงสถานะงาน (เช่น รอดำเนินการ / เสร็จสิ้น)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/constants/status.ts`](../../constants/status.ts.md)
- [`frontend/src/types/record.ts`](../../types/record.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../detail/sections/RequestSection.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../../pages/home/UpcomingList.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { STATUS_CLASS } from '../../constants/status'
```

ดึงตารางจับคู่สถานะกับสี

**บรรทัด 2**

```tsx
import type { RecordStatus } from '../../types/record'
```

ดึงนิยามสถานะงาน

**บรรทัด 4–6**

```tsx
type StatusBadgeProps = {
  status?: RecordStatus
}
```

รับค่า status (ไม่บังคับ)

**บรรทัด 8**

```tsx
/** ป้ายสถานะงาน */
```

คอมเมนต์

**บรรทัด 9**

```tsx
export default function StatusBadge({ status }: StatusBadgeProps) {
```

ประกาศชิ้นส่วน

**บรรทัด 10**

```tsx
  return <span className={`badge ${status ? STATUS_CLASS[status] : ''}`}>{status || '—'}</span>
```

วาดป้าย: ใช้สไตล์ badge + สีตามสถานะ แสดงชื่อสถานะ (ถ้าไม่มีสถานะ แสดงขีด —)

**บรรทัด 11**

```tsx
}
```

ปิดชิ้นส่วน
