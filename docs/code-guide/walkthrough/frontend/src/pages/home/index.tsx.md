# `frontend/src/pages/home/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/home/index.tsx`](../../../../../../../frontend/src/pages/home/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าแรก (Home): รูปอาคาร, ปุ่ม "ปฏิทินรวม" (ปฏิทินทุกอุปกรณ์), และตารางงานตรวจที่กำลังจะถึง 6 รายการ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (18 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 19**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 20**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 21**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า

**บรรทัด 22**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 23**

```tsx
import { getUpcoming } from '../../api/inspections.api'
```

ดึงฟังก์ชันของานที่กำลังจะถึง

**บรรทัด 24**

```tsx
import homeImg from '../../assets/home.jpg'
```

ดึงไฟล์รูปอาคาร

**บรรทัด 25**

```tsx
import CalendarModal from '../../components/calendar/CalendarModal'
```

ดึงปฏิทิน

**บรรทัด 26**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 27**

```tsx
import { devicePath } from '../../config/routes'
```

ดึงตัวสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์

**บรรทัด 28**

```tsx
import UpcomingList from './UpcomingList'
```

ดึงตารางงานที่กำลังจะถึง

**บรรทัด 30**

```tsx
/** หน้า Home: รูปอาคาร + ปุ่ม "ปฏิทินหลัก" + งานที่กำลังจะมาถึง */
```

คอมเมนต์

**บรรทัด 31**

```tsx
export default function Home() {
```

ประกาศหน้า Home

**บรรทัด 32**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 33**

```tsx
  const [calendarOpen, setCalendarOpen] = useState(false)
```

ปฏิทินเปิดอยู่ไหม

**บรรทัด 35**

```tsx
  /** โหลดงานที่กำลังจะมาถึง */
```

คอมเมนต์

**บรรทัด 36–39**

```tsx
  const { data: upcoming = [], isLoading } = useQuery({
    queryKey: [...queryKeys.records, 'upcoming'],
    queryFn: getUpcoming,
  })
```

โหลดงานที่กำลังจะถึง (ระหว่างโหลดใช้รายการว่าง)

**บรรทัด 41–44**

```tsx
  /** เปิดปฏิทินหลัก */
  function openMainCalendar() {
    setCalendarOpen(true)
  }
```

ฟังก์ชัน openMainCalendar — เปิดปฏิทิน

**บรรทัด 46**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 47**

```tsx
    <div className="card home">
```

การ์ดหน้า Home

**บรรทัด 48**

```tsx
      <div className="home-bar">
```

แถบด้านบน

**บรรทัด 49**

```tsx
        <div className="home-hint">Building management system — ศูนย์ควบคุมอาคาร</div>
```

ข้อความ "Building management system — ศูนย์ควบคุมอาคาร"

**บรรทัด 50–52**

```tsx
        <Button icon="calendar" iconSize={32} className="cal-main" title="เปิดปฏิทินหลัก (ทุกอุปกรณ์)" onClick={openMainCalendar}>
          ปฏิทินรวม
        </Button>
```

ปุ่ม "ปฏิทินรวม" (ไอคอนปฏิทินขนาด 32) กดแล้วเปิดปฏิทิน

**บรรทัด 53**

```tsx
      </div>
```

ปิดแถบด้านบน

**บรรทัด 54**

```tsx
      <img className="hero" src={homeImg} alt="ภาพถ่ายอาคาร" />
```

รูปอาคาร

**บรรทัด 55**

```tsx
      <h2 className="sub-title">งานตรวจสอบที่กำลังจะมาถึง</h2>
```

หัวข้อ "งานตรวจสอบที่กำลังจะมาถึง"

**บรรทัด 56–60**

```tsx
      <UpcomingList
        items={upcoming.slice(0, 6)}
        loading={isLoading}
        onOpen={(n) => navigate(devicePath(n.device.cat, n.device.id, n.recordId))}
      />
```

ตารางงาน — แสดงแค่ 6 รายการแรก กดแถวแล้วไปหน้าหมวดของอุปกรณ์พร้อมเปิดงานนั้น

**บรรทัด 61–69**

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

**บรรทัด 70–72**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
