# `frontend/src/components/calendar/DayPopup.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/calendar/`](README.md) · ไฟล์จริง: [`frontend/src/components/calendar/DayPopup.tsx`](../../../../../../frontend/src/components/calendar/DayPopup.tsx) · 55 บรรทัด

## ไฟล์นี้ทำอะไร

ป๊อปอัพรายการในวันที่เลือก พร้อมปุ่มเปิดรายละเอียด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `RecordSummary`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Modal.tsx`](../ui/Modal.tsx.md) — `Modal`
- [`frontend/src/components/ui/StatusBadge.tsx`](../ui/StatusBadge.tsx.md) — `StatusBadge`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](CalendarModal.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DayPopup`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 16](../../../../../../frontend/src/components/calendar/DayPopup.tsx#L16)

```tsx
export default function DayPopup({ date, items, onOpenRecord, onClose }: DayPopupProps)
```

ป๊อปอัพรายการในวัน: Request / อุปกรณ์ / Model, S/N -> "เปิดรายละเอียด"
