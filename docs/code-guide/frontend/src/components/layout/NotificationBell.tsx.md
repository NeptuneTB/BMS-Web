# `frontend/src/components/layout/NotificationBell.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/NotificationBell.tsx`](../../../../../../frontend/src/components/layout/NotificationBell.tsx)

## ไฟล์นี้ทำอะไร

กระดิ่งแจ้งเตือนมุมบน: แสดงตัวเลขจำนวนงานที่ใกล้ถึงกำหนด/เลยกำหนด กดแล้วเห็นรายการ กดรายการแล้วไปเปิดงานนั้น
แสดงแจ้งเตือนรวมทุกหมวดทุกหน้า (ตามที่ตกลงไว้)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/notifications.api.ts`](../../api/notifications.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../ui/PopupMenu.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/types/notification.ts`](../../types/notification.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/Topbar.tsx`](Topbar.tsx.md)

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

ดึง useQuery — ตัวโหลดข้อมูลที่จำผลไว้

**บรรทัด 3**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึง useNavigate — ใช้ไปหน้าอื่น

**บรรทัด 4**

```tsx
import { listNotifications } from '../../api/notifications.api'
```

ดึงฟังก์ชันขอรายการแจ้งเตือน

**บรรทัด 5**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 6**

```tsx
import { devicePath } from '../../config/routes'
```

ดึงตัวสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์

**บรรทัด 7**

```tsx
import type { NotificationItem } from '../../types/notification'
```

ดึงนิยามรายการแจ้งเตือน

**บรรทัด 8**

```tsx
import { fmtDate } from '../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 9**

```tsx
import { catLabel, devLabel } from '../../utils/labels'
```

ดึงตัวช่วยหาชื่อหมวดและชื่ออุปกรณ์

**บรรทัด 10**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 11**

```tsx
import PopupMenu from '../ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 13**

```tsx
/** ข้อความระยะห่างจากวันนี้ */
```

คอมเมนต์

**บรรทัด 14**

```tsx
function dayLabel(diff: number) {
```

ฟังก์ชัน dayLabel รับจำนวนวันจากวันนี้

**บรรทัด 15**

```tsx
  if (diff === 0) return 'วันนี้'
```

0 → "วันนี้"

**บรรทัด 16**

```tsx
  if (diff === 1) return 'พรุ่งนี้'
```

1 → "พรุ่งนี้"

**บรรทัด 17**

```tsx
  return diff > 0 ? `อีก ${diff} วัน` : `เลยกำหนด ${-diff} วัน`
```

มากกว่า 0 → "อีก N วัน" / ติดลบ → "เลยกำหนด N วัน"

**บรรทัด 18**

```tsx
}
```

ปิดฟังก์ชัน

**บรรทัด 20**

```tsx
/** กระดิ่งแจ้งเตือน — แสดงรวมทั้งหมดทุกหน้า */
```

คอมเมนต์

**บรรทัด 21**

```tsx
export default function NotificationBell() {
```

ประกาศชิ้นส่วน NotificationBell

**บรรทัด 22**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 23**

```tsx
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
```

ปุ่มที่เปิดเมนู (null = เมนูปิด)

**บรรทัด 25**

```tsx
  /** โหลดแจ้งเตือนรวมทั้งหมด */
```

คอมเมนต์

**บรรทัด 26–29**

```tsx
  const { data: list = [] } = useQuery({
    queryKey: queryKeys.notifications,
    queryFn: listNotifications,
  })
```

โหลดรายการแจ้งเตือน (จำไว้ใต้ชื่อ notifications) — ระหว่างโหลดใช้รายการว่างไปก่อน

**บรรทัด 31**

```tsx
  /** เปิดรายการจากแจ้งเตือน */
```

คอมเมนต์

**บรรทัด 32**

```tsx
  function openRecord(n: NotificationItem) {
```

ฟังก์ชัน openRecord รับรายการแจ้งเตือน

**บรรทัด 33**

```tsx
    setAnchor(null)
```

ปิดเมนู

**บรรทัด 34**

```tsx
    navigate(devicePath(n.device.cat, n.device.id, n.recordId))
```

ไปหน้าหมวดของอุปกรณ์ พร้อมเปิดแผงรายละเอียดของงานนั้น (เช่น /ups?device=ups-1&record=R001)

**บรรทัด 35**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 37**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 38**

```tsx
    <>
```

กลุ่มเปล่า (ใส่หลายอย่างเคียงกันโดยไม่ต้องมีกล่องครอบ)

**บรรทัด 39**

```tsx
      <button className="tb-btn bell" type="button" aria-label="Notifications" onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}>
```

ปุ่มกระดิ่ง — กดแล้วเปิดเมนู (ถ้าเปิดอยู่ให้ปิด)

**บรรทัด 40**

```tsx
        <Icon name="bell" size={34} />
```

ไอคอนกระดิ่งขนาด 34

**บรรทัด 41**

```tsx
        {list.length > 0 && <span className="bell-badge">{list.length > 9 ? '9+' : list.length}</span>}
```

ถ้ามีแจ้งเตือน แสดงวงกลมตัวเลข (เกิน 9 แสดง 9+)

**บรรทัด 42**

```tsx
      </button>
```

ปิดปุ่ม

**บรรทัด 43**

```tsx
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="notif-menu">
```

เมนูเด้งใต้กระดิ่ง

**บรรทัด 44–47**

```tsx
        <div className="notif-head">
          <b>การแจ้งเตือน</b>
          <span>ทุกอุปกรณ์</span>
        </div>
```

หัวเมนู: "การแจ้งเตือน" และ "ทุกอุปกรณ์"

**บรรทัด 48**

```tsx
        {!list.length && <div className="notif-empty">ไม่มีการตรวจสอบที่ใกล้ถึง</div>}
```

ถ้าไม่มีรายการ แสดง "ไม่มีการตรวจสอบที่ใกล้ถึง"

**บรรทัด 49**

```tsx
        {list.slice(0, 12).map((n) => (
```

วนแสดงไม่เกิน 12 รายการแรก

**บรรทัด 50–55**

```tsx
          <button
            key={n.recordId}
            type="button"
            className={'notif' + (n.status === 'รอการยืนยัน' ? ' review' : n.diff < 0 ? ' late' : n.diff === 0 ? ' now' : '')}
            onClick={() => openRecord(n)}
          >
```

แต่ละรายการเป็นปุ่ม — สีม่วงถ้า รอการยืนยัน (review), สีแดงถ้าเลยกำหนด (late), เน้นถ้าเป็นวันนี้ (now) กดแล้วเปิดงาน

**บรรทัด 56–61**

```tsx
            <div className="notif-top">
              <b>
                {catLabel(n.device.cat)} · {devLabel(n.device)}
              </b>
              <span className="notif-day">{n.status === 'รอการยืนยัน' ? 'รอการยืนยัน' : dayLabel(n.diff)}</span>
            </div>
```

บรรทัดบน: "หมวด · ชื่ออุปกรณ์" และด้านขวาแสดง "รอการยืนยัน" หรือระยะห่างจากวันนี้

**บรรทัด 62–64**

```tsx
            <div className="notif-sub">
              {fmtDate(n.date)} · {n.service || 'Request'}
            </div>
```

บรรทัดรอง: วันที่ · บริการ

**บรรทัด 65–69**

```tsx
            {n.device.hasDetail && (
              <div className="notif-sub">
                Model : {n.device.model || '----'}&nbsp;&nbsp; S/N : {n.device.sn || '----'}
              </div>
            )}
```

ถ้าอุปกรณ์มี Detail แสดง Model และ S/N (ไม่มีค่าแสดง ----)

**บรรทัด 70–71**

```tsx
          </button>
        ))}
```

ปิดปุ่มรายการและปิดการวน

**บรรทัด 72–75**

```tsx
      </PopupMenu>
    </>
  )
}
```

ปิดเมนู ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
