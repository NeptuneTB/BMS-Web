# `frontend/src/components/calendar/CalendarModal.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/calendar/`](README.md) · ไฟล์จริง: [`frontend/src/components/calendar/CalendarModal.tsx`](../../../../../../frontend/src/components/calendar/CalendarModal.tsx) · 120 บรรทัด

## ไฟล์นี้ทำอะไร

ปฏิทินป๊อปอัพ: ปฏิทินหลัก (ทุกอุปกรณ์) หรือของอุปกรณ์เดียว เลื่อนเดือนได้ คลิกวันเพื่อดูรายการ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `getCalendarMonth`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/constants/date.ts`](../../constants/date.ts.md) — `THAI_DOW`, `THAI_MONTHS`
- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md) — `useEscape`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `RecordSummary`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`, `parseYmd`, `todayStr`, `ymd`
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/calendar/DayPopup.tsx`](DayPopup.tsx.md) — `DayPopup`

**ใช้ไลบรารีภายนอก:** `react`, `react-dom`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../detail/DetailPanel.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../../pages/home/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `firstOfMonth`

ฟังก์ชัน · [บรรทัด 23](../../../../../../frontend/src/components/calendar/CalendarModal.tsx#L23)

```tsx
const firstOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
```

### `CalendarModal`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 26](../../../../../../frontend/src/components/calendar/CalendarModal.tsx#L26)

```tsx
export default function CalendarModal({ open, onClose, title, label, deviceId, startDate, onOpenRecord }: CalendarModalProps)
```

ปฏิทินป๊อปอัพเต็มด้านขวาของ Sidebar: ปฏิทินหลัก (ทุกอุปกรณ์) หรือของอุปกรณ์เดียว

#### `CalendarModal › prevMonth`

ฟังก์ชันย่อย · [บรรทัด 44](../../../../../../frontend/src/components/calendar/CalendarModal.tsx#L44)

```tsx
const prevMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))
```

เดือนก่อน

#### `CalendarModal › nextMonth`

ฟังก์ชันย่อย · [บรรทัด 46](../../../../../../frontend/src/components/calendar/CalendarModal.tsx#L46)

```tsx
const nextMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))
```

เดือนถัดไป

#### `CalendarModal › goToday`

ฟังก์ชันย่อย · [บรรทัด 48](../../../../../../frontend/src/components/calendar/CalendarModal.tsx#L48)

```tsx
const goToday = () => setView(firstOfMonth(new Date()))
```

กลับเดือนนี้

#### `CalendarModal › onDayClick`

ฟังก์ชันย่อย · [บรรทัด 50](../../../../../../frontend/src/components/calendar/CalendarModal.tsx#L50)

```tsx
const onDayClick = (date: string) => byDate[date]?.length && setDay(date)
```

คลิกช่องวันที่ -> ป๊อปอัพรายการวัน
