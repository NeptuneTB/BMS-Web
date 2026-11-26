# `frontend/src/pages/home/UpcomingList.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/home/`](README.md) · ไฟล์จริง: [`frontend/src/pages/home/UpcomingList.tsx`](../../../../../../frontend/src/pages/home/UpcomingList.tsx) · 30 บรรทัด

## ไฟล์นี้ทำอะไร

รายการงานที่กำลังจะมาถึง (วันที่ / อุปกรณ์ / หมวด / สถานะ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/ListTable.tsx`](../../components/ui/ListTable.tsx.md) — `ListTable`
- [`frontend/src/components/ui/StatusBadge.tsx`](../../components/ui/StatusBadge.tsx.md) — `StatusBadge`
- [`frontend/src/types/notification.ts`](../../types/notification.ts.md) — `NotificationItem`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/home/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `UpcomingList`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 14](../../../../../../frontend/src/pages/home/UpcomingList.tsx#L14)

```tsx
export default function UpcomingList({ items, loading, onOpen }: UpcomingListProps)
```

รายการงานที่กำลังจะมาถึง (Date | Device | Category | Status)
