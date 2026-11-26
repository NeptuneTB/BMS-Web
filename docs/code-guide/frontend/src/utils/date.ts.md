# `frontend/src/utils/date.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/date.ts`](../../../../../frontend/src/utils/date.ts) · 24 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวช่วยวันที่ฝั่งหน้าเว็บ: YYYY-MM-DD, วันนี้, แสดงเป็น DD-MM-YYYY

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `fmtDate`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/calendar/DayPopup.tsx`](../components/calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../components/detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../components/detail/ScheduleChangeDialog.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](../components/detail/sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/dashboard/index.tsx`](../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../pages/reports/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../pages/work-orders/WorkOrderDetail.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../pages/work-orders/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `pad2`

ฟังก์ชัน · export · [บรรทัด 2](../../../../../frontend/src/utils/date.ts#L2)

```ts
export function pad2(n: number)
```

เติม 0 ให้ครบ 2 หลัก

### `ymd`

ฟังก์ชัน · export · [บรรทัด 7](../../../../../frontend/src/utils/date.ts#L7)

```ts
export function ymd(d: Date)
```

Date -> 'YYYY-MM-DD'

### `todayStr`

ฟังก์ชัน · export · [บรรทัด 12](../../../../../frontend/src/utils/date.ts#L12)

```ts
export function todayStr()
```

วันนี้ในรูป 'YYYY-MM-DD'

### `fmtDate`

ส่งต่อ (re-export) · export · [บรรทัด 17](../../../../../frontend/src/utils/date.ts#L17)

```ts
export { fmtDate } from '@bms/shared'
```

'YYYY-MM-DD' -> 'DD-MM-YYYY' (ตามแบบ) — ชุดเดียวกับ backend

### `parseYmd`

ฟังก์ชัน · export · [บรรทัด 20](../../../../../frontend/src/utils/date.ts#L20)

```ts
export function parseYmd(s: string)
```

'YYYY-MM-DD' -> Date
