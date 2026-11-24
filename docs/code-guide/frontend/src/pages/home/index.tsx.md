# `frontend/src/pages/home/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/home/`](README.md) · ไฟล์จริง: [`frontend/src/pages/home/index.tsx`](../../../../../../frontend/src/pages/home/index.tsx)

## ไฟล์นี้ทำอะไร

หน้าแรก (Home): รูปอาคาร, ปุ่ม "ปฏิทินรวม" (ปฏิทินทุกอุปกรณ์), และตารางงานตรวจที่กำลังจะถึง 6 รายการ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/calendar/CalendarModal.tsx`](../../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/pages/home/UpcomingList.tsx`](UpcomingList.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 3**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า

**บรรทัด 4**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 5**

```tsx
import { getUpcoming } from '../../api/inspections.api'
```

ดึงฟังก์ชันของานที่กำลังจะถึง

**บรรทัด 6**

```tsx
import homeImg from '../../assets/home.jpg'
```

ดึงไฟล์รูปอาคาร

**บรรทัด 7**

```tsx
import CalendarModal from '../../components/calendar/CalendarModal'
```

ดึงปฏิทิน

**บรรทัด 8**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 9**

```tsx
import { devicePath } from '../../config/routes'
```

ดึงตัวสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์

**บรรทัด 10**

```tsx
import UpcomingList from './UpcomingList'
```

ดึงตารางงานที่กำลังจะถึง

**บรรทัด 12**

```tsx
/** หน้า Home: รูปอาคาร + ปุ่ม "ปฏิทินหลัก" + งานที่กำลังจะมาถึง */
```

คอมเมนต์

**บรรทัด 13**

```tsx
export default function Home() {
```

ประกาศหน้า Home

**บรรทัด 14**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 15**

```tsx
  const [calendarOpen, setCalendarOpen] = useState(false)
```

ปฏิทินเปิดอยู่ไหม

**บรรทัด 17**

```tsx
  /** โหลดงานที่กำลังจะมาถึง */
```

คอมเมนต์

**บรรทัด 18–21**

```tsx
  const { data: upcoming = [], isLoading } = useQuery({
    queryKey: [...queryKeys.records, 'upcoming'],
    queryFn: getUpcoming,
  })
```

โหลดงานที่กำลังจะถึง (ระหว่างโหลดใช้รายการว่าง)

**บรรทัด 23–26**

```tsx
  /** เปิดปฏิทินหลัก */
  function openMainCalendar() {
    setCalendarOpen(true)
  }
```

ฟังก์ชัน openMainCalendar — เปิดปฏิทิน

**บรรทัด 28**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 29**

```tsx
    <div className="card home">
```

การ์ดหน้า Home

**บรรทัด 30**

```tsx
      <div className="home-bar">
```

แถบด้านบน

**บรรทัด 31**

```tsx
        <div className="home-hint">Building management system — ศูนย์ควบคุมอาคาร</div>
```

ข้อความ "Building management system — ศูนย์ควบคุมอาคาร"

**บรรทัด 32–34**

```tsx
        <Button icon="calendar" iconSize={32} className="cal-main" title="เปิดปฏิทินหลัก (ทุกอุปกรณ์)" onClick={openMainCalendar}>
          ปฏิทินรวม
        </Button>
```

ปุ่ม "ปฏิทินรวม" (ไอคอนปฏิทินขนาด 32) กดแล้วเปิดปฏิทิน

**บรรทัด 35**

```tsx
      </div>
```

ปิดแถบด้านบน

**บรรทัด 36**

```tsx
      <img className="hero" src={homeImg} alt="ภาพถ่ายอาคาร" />
```

รูปอาคาร

**บรรทัด 37**

```tsx
      <h2 className="sub-title">งานตรวจสอบที่กำลังจะมาถึง</h2>
```

หัวข้อ "งานตรวจสอบที่กำลังจะมาถึง"

**บรรทัด 38–42**

```tsx
      <UpcomingList
        items={upcoming.slice(0, 6)}
        loading={isLoading}
        onOpen={(n) => navigate(devicePath(n.device.cat, n.device.id, n.recordId))}
      />
```

ตารางงาน — แสดงแค่ 6 รายการแรก กดแถวแล้วไปหน้าหมวดของอุปกรณ์พร้อมเปิดงานนั้น

**บรรทัด 43–51**

```tsx
      {calendarOpen && (
        <CalendarModal
          open
          onClose={() => setCalendarOpen(false)}
          title="ปฏิทินหลัก"
          label="ทุกอุปกรณ์ (UPS, Battery, Chiller, Electrical System)"
          onOpenRecord={(item) => navigate(devicePath(item.device.cat, item.device.id, item.id))}
        />
      )}
```

ถ้าเปิดปฏิทิน: ปฏิทินหลัก ขอบเขตทุกอุปกรณ์ กดเปิดงานแล้วไปหน้าหมวดพร้อมเปิดงานนั้น

**บรรทัด 52–54**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
