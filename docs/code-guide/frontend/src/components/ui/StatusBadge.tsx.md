# `frontend/src/components/ui/StatusBadge.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/StatusBadge.tsx`](../../../../../../frontend/src/components/ui/StatusBadge.tsx) · 12 บรรทัด

## ไฟล์นี้ทำอะไร

ป้ายสถานะงานพร้อมสีตามสถานะ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/constants/status.ts`](../../constants/status.ts.md) — `STATUS_CLASS`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `RecordStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../detail/sections/RequestSection.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `StatusBadge`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 9](../../../../../../frontend/src/components/ui/StatusBadge.tsx#L9)

```tsx
export default function StatusBadge({ status }: StatusBadgeProps)
```

ป้ายสถานะงาน
