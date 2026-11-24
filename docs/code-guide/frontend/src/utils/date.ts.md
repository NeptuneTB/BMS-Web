# `frontend/src/utils/date.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/date.ts`](../../../../../frontend/src/utils/date.ts)

## ไฟล์นี้ทำอะไร

ตัวช่วยเรื่องวันที่ — ในระบบนี้เก็บวันที่เป็นข้อความรูปแบบ ปี-เดือน-วัน (เช่น 2026-11-24) และแสดงบนจอเป็น วัน-เดือน-ปี (24-11-2026)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/calendar/DayPopup.tsx`](../components/calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../components/detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](../components/detail/sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](../pages/home/UpcomingList.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** เติม 0 ให้ครบ 2 หลัก */
```

คอมเมนต์

**บรรทัด 2**

```ts
export function pad2(n: number) {
```

ฟังก์ชัน pad2 รับตัวเลข

**บรรทัด 3**

```ts
  return String(n).padStart(2, '0')
```

แปลงเป็นข้อความและเติม 0 ข้างหน้าให้ครบ 2 หลัก (5 → "05", 12 → "12")

**บรรทัด 4**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 6**

```ts
/** Date -> 'YYYY-MM-DD' */
```

คอมเมนต์

**บรรทัด 7**

```ts
export function ymd(d: Date) {
```

ฟังก์ชัน ymd รับวันที่ (Date)

**บรรทัด 8**

```ts
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
```

ประกอบเป็นข้อความ ปี-เดือน-วัน — getMonth() นับเดือนจาก 0 จึงต้อง +1 (มกราคม = 0)

**บรรทัด 9**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 11**

```ts
/** วันนี้ในรูป 'YYYY-MM-DD' */
```

คอมเมนต์

**บรรทัด 12–14**

```ts
export function todayStr() {
  return ymd(new Date())
}
```

ฟังก์ชัน todayStr: วันนี้ในรูป ปี-เดือน-วัน (new Date() = วันเวลาปัจจุบัน)

**บรรทัด 16**

```ts
/** 'YYYY-MM-DD' -> 'DD-MM-YYYY' (ตามแบบ) */
```

คอมเมนต์

**บรรทัด 17**

```ts
export function fmtDate(s?: string) {
```

ฟังก์ชัน fmtDate รับข้อความวันที่ (ไม่ใส่ก็ได้)

**บรรทัด 18**

```ts
  return s ? s.split('-').reverse().join('-') : ''
```

ถ้ามีค่า: แยกด้วย "-" → กลับลำดับ → ต่อกลับด้วย "-" (2026-11-24 → 24-11-2026) ถ้าไม่มีค่า คืนข้อความว่าง

**บรรทัด 19**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 21**

```ts
/** 'YYYY-MM-DD' -> Date */
```

คอมเมนต์

**บรรทัด 22**

```ts
export function parseYmd(s: string) {
```

ฟังก์ชัน parseYmd รับข้อความ ปี-เดือน-วัน

**บรรทัด 23**

```ts
  const [y, m, d] = s.split('-').map(Number)
```

แยกเป็นตัวเลข 3 ตัว: ปี เดือน วัน

**บรรทัด 24**

```ts
  return new Date(y, m - 1, d)
```

สร้างวันที่ (Date) จากตัวเลข — เดือนต้อง -1 เพราะ Date นับเดือนจาก 0

**บรรทัด 25**

```ts
}
```

ปิดฟังก์ชัน
