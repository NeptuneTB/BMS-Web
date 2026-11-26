# `frontend/src/pages/home/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/home/`](README.md) · ไฟล์จริง: [`frontend/src/pages/home/index.tsx`](../../../../../../frontend/src/pages/home/index.tsx) · 54 บรรทัด

## ไฟล์นี้ทำอะไร

หน้า Home: รูปอาคาร ปุ่มปฏิทินหลัก และงานที่กำลังจะมาถึง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `getUpcoming`
- `../../assets/home.jpg` (รูป / ไฟล์ประกอบ) — `homeImg`
- [`frontend/src/components/calendar/CalendarModal.tsx`](../../components/calendar/CalendarModal.tsx.md) — `CalendarModal`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `devicePath`
- [`frontend/src/pages/home/UpcomingList.tsx`](UpcomingList.tsx.md) — `UpcomingList`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Home`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../frontend/src/pages/home/index.tsx#L13)

```tsx
export default function Home()
```

หน้า Home: รูปอาคาร + ปุ่ม "ปฏิทินหลัก" + งานที่กำลังจะมาถึง

#### `Home › openMainCalendar`

ฟังก์ชันย่อย · [บรรทัด 23](../../../../../../frontend/src/pages/home/index.tsx#L23)

```tsx
function openMainCalendar()
```

เปิดปฏิทินหลัก
