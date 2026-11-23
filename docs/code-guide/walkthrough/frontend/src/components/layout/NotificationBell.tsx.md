# `frontend/src/components/layout/NotificationBell.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/layout/NotificationBell.tsx`](../../../../../../../frontend/src/components/layout/NotificationBell.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

กระดิ่งแจ้งเตือนมุมบน: แสดงตัวเลขจำนวนงานที่ใกล้ถึงกำหนด/เลยกำหนด กดแล้วเห็นรายการ กดรายการแล้วไปเปิดงานนั้น
แสดงแจ้งเตือนรวมทุกหมวดทุกหน้า (ตามที่ตกลงไว้)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (21 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 22**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 23**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึง useQuery — ตัวโหลดข้อมูลที่จำผลไว้

**บรรทัด 24**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึง useNavigate — ใช้ไปหน้าอื่น

**บรรทัด 25**

```tsx
import { listNotifications } from '../../api/notifications.api'
```

ดึงฟังก์ชันขอรายการแจ้งเตือน

**บรรทัด 26**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 27**

```tsx
import { devicePath } from '../../config/routes'
```

ดึงตัวสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์

**บรรทัด 28**

```tsx
import type { NotificationItem } from '../../types/notification'
```

ดึงนิยามรายการแจ้งเตือน

**บรรทัด 29**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 30**

```tsx
import { catLabel, devLabel } from '../../utils/labels'
```

ดึงตัวช่วยหาชื่อหมวดและชื่ออุปกรณ์

**บรรทัด 31**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 32**

```tsx
import PopupMenu from '../ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 34**

```tsx
/** ข้อความระยะห่างจากวันนี้ */
```

คอมเมนต์

**บรรทัด 35**

```tsx
function dayLabel(diff: number) {
```

ฟังก์ชัน dayLabel รับจำนวนวันจากวันนี้

**บรรทัด 36**

```tsx
  if (diff === 0) return 'วันนี้'
```

0 → "วันนี้"

**บรรทัด 37**

```tsx
  if (diff === 1) return 'พรุ่งนี้'
```

1 → "พรุ่งนี้"

**บรรทัด 38**

```tsx
  return diff > 0 ? `อีก ${diff} วัน` : `เลยกำหนด ${-diff} วัน`
```

มากกว่า 0 → "อีก N วัน" / ติดลบ → "เลยกำหนด N วัน"

**บรรทัด 39**

```tsx
}
```

ปิดฟังก์ชัน

**บรรทัด 41**

```tsx
/** กระดิ่งแจ้งเตือน — แสดงรวมทั้งหมดทุกหน้า */
```

คอมเมนต์

**บรรทัด 42**

```tsx
export default function NotificationBell() {
```

ประกาศชิ้นส่วน NotificationBell

**บรรทัด 43**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 44**

```tsx
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
```

ปุ่มที่เปิดเมนู (null = เมนูปิด)

**บรรทัด 46**

```tsx
  /** โหลดแจ้งเตือนรวมทั้งหมด */
```

คอมเมนต์

**บรรทัด 47–50**

```tsx
  const { data: list = [] } = useQuery({
    queryKey: queryKeys.notifications,
    queryFn: listNotifications,
  })
```

โหลดรายการแจ้งเตือน (จำไว้ใต้ชื่อ notifications) — ระหว่างโหลดใช้รายการว่างไปก่อน

**บรรทัด 52**

```tsx
  /** เปิดรายการจากแจ้งเตือน */
```

คอมเมนต์

**บรรทัด 53**

```tsx
  function openRecord(n: NotificationItem) {
```

ฟังก์ชัน openRecord รับรายการแจ้งเตือน

**บรรทัด 54**

```tsx
    setAnchor(null)
```

ปิดเมนู

**บรรทัด 55**

```tsx
    navigate(devicePath(n.device.cat, n.device.id, n.recordId))
```

ไปหน้าหมวดของอุปกรณ์ พร้อมเปิดแผงรายละเอียดของงานนั้น (เช่น /ups?device=ups-1&record=R001)

**บรรทัด 56**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 58**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 59**

```tsx
    <>
```

กลุ่มเปล่า (ใส่หลายอย่างเคียงกันโดยไม่ต้องมีกล่องครอบ)

**บรรทัด 60**

```tsx
      <button className="tb-btn bell" type="button" aria-label="Notifications" onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}>
```

ปุ่มกระดิ่ง — กดแล้วเปิดเมนู (ถ้าเปิดอยู่ให้ปิด)

**บรรทัด 61**

```tsx
        <Icon name="bell" size={34} />
```

ไอคอนกระดิ่งขนาด 34

**บรรทัด 62**

```tsx
        {list.length > 0 && <span className="bell-badge">{list.length > 9 ? '9+' : list.length}</span>}
```

ถ้ามีแจ้งเตือน แสดงวงกลมตัวเลข (เกิน 9 แสดง 9+)

**บรรทัด 63**

```tsx
      </button>
```

ปิดปุ่ม

**บรรทัด 64**

```tsx
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="notif-menu">
```

เมนูเด้งใต้กระดิ่ง

**บรรทัด 65–68**

```tsx
        <div className="notif-head">
          <b>การแจ้งเตือน</b>
          <span>ทุกอุปกรณ์</span>
        </div>
```

หัวเมนู: "การแจ้งเตือน" และ "ทุกอุปกรณ์"

**บรรทัด 69**

```tsx
        {!list.length && <div className="notif-empty">ไม่มีการตรวจสอบที่ใกล้ถึง</div>}
```

ถ้าไม่มีรายการ แสดง "ไม่มีการตรวจสอบที่ใกล้ถึง"

**บรรทัด 70**

```tsx
        {list.slice(0, 12).map((n) => (
```

วนแสดงไม่เกิน 12 รายการแรก

**บรรทัด 71–76**

```tsx
          <button
            key={n.recordId}
            type="button"
            className={'notif' + (n.diff < 0 ? ' late' : n.diff === 0 ? ' now' : '')}
            onClick={() => openRecord(n)}
          >
```

แต่ละรายการเป็นปุ่ม — สีแดงถ้าเลยกำหนด (late), เน้นถ้าเป็นวันนี้ (now) กดแล้วเปิดงาน

**บรรทัด 77–82**

```tsx
            <div className="notif-top">
              <b>
                {catLabel(n.device.cat)} · {devLabel(n.device)}
              </b>
              <span className="notif-day">{dayLabel(n.diff)}</span>
            </div>
```

บรรทัดบน: "หมวด · ชื่ออุปกรณ์" และระยะห่างจากวันนี้

**บรรทัด 83–85**

```tsx
            <div className="notif-sub">
              {fmtDate(n.date)} · {n.service || 'Request'}
            </div>
```

บรรทัดรอง: วันที่ · บริการ

**บรรทัด 86–90**

```tsx
            {n.device.hasDetail && (
              <div className="notif-sub">
                Model : {n.device.model || '----'}&nbsp;&nbsp; S/N : {n.device.sn || '----'}
              </div>
            )}
```

ถ้าอุปกรณ์มี Detail แสดง Model และ S/N (ไม่มีค่าแสดง ----)

**บรรทัด 91–92**

```tsx
          </button>
        ))}
```

ปิดปุ่มรายการและปิดการวน

**บรรทัด 93–96**

```tsx
      </PopupMenu>
    </>
  )
}
```

ปิดเมนู ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
