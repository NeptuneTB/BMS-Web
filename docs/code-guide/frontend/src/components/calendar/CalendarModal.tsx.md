# `frontend/src/components/calendar/CalendarModal.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/calendar/`](README.md) · ไฟล์จริง: [`frontend/src/components/calendar/CalendarModal.tsx`](../../../../../../frontend/src/components/calendar/CalendarModal.tsx)

## ไฟล์นี้ทำอะไร

ปฏิทินรายเดือนเต็มจอ (ด้านขวาของเมนูซ้าย) — วันไหนมีงานจะมีป้าย "มีการตรวจสอบ" กดวันนั้นแล้วเห็นรายการงาน
ใช้ทั้ง "ปฏิทินหลัก" (ทุกอุปกรณ์ ในหน้า Home) และ "ปฏิทินอุปกรณ์" (เฉพาะอุปกรณ์เดียว ในแผงรายละเอียด)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/calendar/DayPopup.tsx`](DayPopup.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md)
- [`frontend/src/constants/date.ts`](../../constants/date.ts.md)
- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md)
- [`frontend/src/types/record.ts`](../../types/record.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../detail/DetailPanel.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../../pages/home/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useMemo, useState } from 'react'
```

ดึง useMemo (จำผลคำนวณ) และ useState (เก็บค่า)

**บรรทัด 2**

```tsx
import { createPortal } from 'react-dom'
```

ดึงตัววาดไว้ท้ายหน้าเว็บ

**บรรทัด 3**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 4**

```tsx
import { getCalendarMonth } from '../../api/inspections.api'
```

ดึงฟังก์ชันของานทั้งเดือน

**บรรทัด 5**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 6**

```tsx
import { THAI_DOW, THAI_MONTHS } from '../../constants/date'
```

ดึงชื่อวันและชื่อเดือนภาษาไทย

**บรรทัด 7**

```tsx
import { useEscape } from '../../hooks/useEscape'
```

ดึงตัวช่วยปิดด้วย Esc

**บรรทัด 8**

```tsx
import type { RecordSummary } from '../../types/record'
```

ดึงนิยาม Request แบบย่อ

**บรรทัด 9**

```tsx
import { fmtDate, parseYmd, todayStr, ymd } from '../../utils/date'
```

ดึงตัวช่วยวันที่

**บรรทัด 10**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 11**

```tsx
import DayPopup from './DayPopup'
```

ดึงกล่องรายการงานในวัน

**บรรทัด 13**

```tsx
type CalendarModalProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 14**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 15**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 16–17**

```tsx
  /** เช่น "ปฏิทินหลัก" / "ปฏิทินอุปกรณ์" */
  title: string
```

title — หัวเรื่อง เช่น "ปฏิทินหลัก"

**บรรทัด 18–19**

```tsx
  /** ขอบเขต เช่น "ทุกอุปกรณ์ (...)" / "UPS · UPS 1" */
  label?: string
```

label — คำอธิบายขอบเขต เช่น "UPS · UPS 1"

**บรรทัด 20–21**

```tsx
  /** ไม่ระบุ = ทุกอุปกรณ์ */
  deviceId?: string
```

deviceId — อุปกรณ์ที่ดู (ไม่ใส่ = ทุกอุปกรณ์)

**บรรทัด 22–23**

```tsx
  /** เดือนเริ่มต้น (YYYY-MM-DD) */
  startDate?: string
```

startDate — เดือนที่แสดงตอนเปิด

**บรรทัด 24**

```tsx
  onOpenRecord: (item: RecordSummary) => void
```

onOpenRecord — ทำอะไรเมื่อกด "เปิดรายละเอียด" ของงาน

**บรรทัด 25**

```tsx
}
```

ปิดรายการ

**บรรทัด 27**

```tsx
const firstOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
```

ฟังก์ชันย่อ firstOfMonth: วันที่ 1 ของเดือนเดียวกับวันที่ที่ให้มา

**บรรทัด 29**

```tsx
/** ปฏิทินป๊อปอัพเต็มด้านขวาของ Sidebar: ปฏิทินหลัก (ทุกอุปกรณ์) หรือของอุปกรณ์เดียว */
```

คอมเมนต์

**บรรทัด 30**

```tsx
export default function CalendarModal({ open, onClose, title, label, deviceId, startDate, onOpenRecord }: CalendarModalProps) {
```

ประกาศชิ้นส่วน CalendarModal

**บรรทัด 31**

```tsx
  const [view, setView] = useState(() => firstOfMonth(startDate ? parseYmd(startDate) : new Date()))
```

เดือนที่กำลังดู — เริ่มจากเดือนของ startDate ถ้ามี ไม่งั้นเดือนนี้

**บรรทัด 32**

```tsx
  const [day, setDay] = useState<string | null>(null)
```

วันที่ที่กดเพื่อดูรายการ (null = ไม่ได้เปิด)

**บรรทัด 33**

```tsx
  useEscape(open, onClose)
```

กด Esc แล้วปิดปฏิทินได้

**บรรทัด 35–39**

```tsx
  const { data: recs = [] } = useQuery({
    queryKey: [...queryKeys.calendar, view.getFullYear(), view.getMonth() + 1, deviceId ?? 'all'],
    queryFn: () => getCalendarMonth(view.getFullYear(), view.getMonth() + 1, deviceId),
    enabled: open,
  })
```

โหลดงานทั้งเดือนที่กำลังดู (จำไว้ตาม ปี + เดือน + อุปกรณ์) โหลดเฉพาะตอนปฏิทินเปิดอยู่ (enabled)

**บรรทัด 41**

```tsx
  const byDate = useMemo(() => {
```

จัดกลุ่มงานตามวันที่ (คำนวณใหม่เฉพาะเมื่อรายการเปลี่ยน)

**บรรทัด 42**

```tsx
    const m: Record<string, RecordSummary[]> = {}
```

เตรียมกล่อง วันที่ → รายการงาน

**บรรทัด 43**

```tsx
    for (const r of recs) (m[r.date] ??= []).push(r)
```

วนทุกงาน ใส่ลงกลุ่มของวันที่นั้น (ถ้ายังไม่มีกลุ่ม สร้างใหม่)

**บรรทัด 44–45**

```tsx
    return m
  }, [recs])
```

ส่งผลกลับและปิด

**บรรทัด 47–48**

```tsx
  /** เดือนก่อน */
  const prevMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))
```

prevMonth — เลื่อนไปเดือนก่อน

**บรรทัด 49–50**

```tsx
  /** เดือนถัดไป */
  const nextMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))
```

nextMonth — เลื่อนไปเดือนถัดไป

**บรรทัด 51–52**

```tsx
  /** กลับเดือนนี้ */
  const goToday = () => setView(firstOfMonth(new Date()))
```

goToday — กลับมาเดือนปัจจุบัน

**บรรทัด 53–54**

```tsx
  /** คลิกช่องวันที่ -> ป๊อปอัพรายการวัน */
  const onDayClick = (date: string) => byDate[date]?.length && setDay(date)
```

onDayClick — กดช่องวันที่: ถ้าวันนั้นมีงาน เปิดกล่องรายการ

**บรรทัด 56**

```tsx
  if (!open) return null
```

ถ้าปฏิทินไม่ได้เปิด ไม่วาดอะไร

**บรรทัด 58**

```tsx
  // ตารางคงที่ 6 สัปดาห์ x 7 วัน เริ่มวันอาทิตย์
```

คอมเมนต์: ตารางมี 6 สัปดาห์ × 7 วันเสมอ เริ่มวันอาทิตย์

**บรรทัด 59**

```tsx
  const start = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay())
```

หาวันอาทิตย์ก่อนหรือตรงกับวันที่ 1 ของเดือน (วันแรกของตาราง)

**บรรทัด 60**

```tsx
  const today = todayStr()
```

วันนี้ (ใช้ไฮไลต์)

**บรรทัด 61**

```tsx
  const cells = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
```

สร้างรายการ 42 วันต่อเนื่องจากวันแรกของตาราง

**บรรทัด 63**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 64**

```tsx
    <div className="cal-overlay" role="dialog" aria-label="Calendar">
```

กล่องปฏิทินเต็มจอ

**บรรทัด 65**

```tsx
      <div className="cal-head">
```

ส่วนหัว

**บรรทัด 66–72**

```tsx
        <div className="cal-head-l">
          <Icon name="calendar" size={26} />
          <div>
            <div className="cal-scope">{title}</div>
            <div className="cal-sub">{label}</div>
          </div>
        </div>
```

ฝั่งซ้ายของหัว: ไอคอนปฏิทิน หัวเรื่อง และคำอธิบายขอบเขต

**บรรทัด 73**

```tsx
        <div className="cal-nav">
```

ฝั่งขวาของหัว (ปุ่มเลื่อนเดือน)

**บรรทัด 74–76**

```tsx
          <button className="btn small" type="button" onClick={goToday}>
            วันนี้
          </button>
```

ปุ่ม "วันนี้"

**บรรทัด 77–79**

```tsx
          <button className="icon-btn" type="button" aria-label="เดือนก่อนหน้า" onClick={prevMonth}>
            <Icon name="left" size={22} />
          </button>
```

ปุ่มเดือนก่อน (ลูกศรซ้าย)

**บรรทัด 80–82**

```tsx
          <div className="cal-title">
            {THAI_MONTHS[view.getMonth()]} {view.getFullYear()}
          </div>
```

ชื่อเดือนภาษาไทยและปี (ค.ศ.)

**บรรทัด 83–85**

```tsx
          <button className="icon-btn" type="button" aria-label="เดือนถัดไป" onClick={nextMonth}>
            <Icon name="right" size={22} />
          </button>
```

ปุ่มเดือนถัดไป (ลูกศรขวา)

**บรรทัด 86–88**

```tsx
          <button className="icon-btn close" type="button" aria-label="ปิดปฏิทิน" onClick={onClose}>
            <Icon name="close" size={24} />
          </button>
```

ปุ่มปิดปฏิทิน

**บรรทัด 89–90**

```tsx
        </div>
      </div>
```

ปิดฝั่งขวาและปิดส่วนหัว

**บรรทัด 91**

```tsx
      <div className="cal-body">
```

ส่วนเนื้อปฏิทิน

**บรรทัด 92**

```tsx
        <div className="cal-grid">
```

ตาราง 7 คอลัมน์

**บรรทัด 93–97**

```tsx
          {THAI_DOW.map((d) => (
            <div key={d} className="cal-dow">
              {d}
            </div>
          ))}
```

แถวแรก: ชื่อวัน อา. ถึง ส.

**บรรทัด 98**

```tsx
          {cells.map((d) => {
```

วนทุกช่องวันที่ 42 ช่อง

**บรรทัด 99**

```tsx
            const key = ymd(d)
```

ข้อความวันที่ ปี-เดือน-วัน ของช่องนี้

**บรรทัด 100**

```tsx
            const has = !!byDate[key]?.length
```

วันนี้มีงานไหม

**บรรทัด 101**

```tsx
            const cls = ['cal-cell', d.getMonth() !== view.getMonth() && 'other', key === today && 'today', has && 'has'].filter(Boolean).join(' ')
```

สไตล์ของช่อง: cal-cell + other (ถ้าเป็นวันของเดือนอื่น สีจาง) + today (ถ้าเป็นวันนี้) + has (ถ้ามีงาน)

**บรรทัด 102–107**

```tsx
            return (
              <button key={key} type="button" className={cls} aria-label={`${fmtDate(key)}${has ? ' มีการตรวจสอบ' : ''}`} onClick={() => onDayClick(key)}>
                <span className="cal-num">{d.getDate()}</span>
                {has && <span className="cal-chip">มีการตรวจสอบ</span>}
              </button>
            )
```

วาดช่องเป็นปุ่ม: ตัวเลขวันที่ และป้าย "มีการตรวจสอบ" ถ้ามีงาน กดแล้วเรียก onDayClick (aria-label = คำอ่านสำหรับโปรแกรมอ่านหน้าจอ)

**บรรทัด 108–110**

```tsx
          })}
        </div>
      </div>
```

ปิดการวน ปิดตาราง และปิดส่วนเนื้อ

**บรรทัด 111–120**

```tsx
      <DayPopup
        date={day}
        items={day ? (byDate[day] ?? []) : []}
        onClose={() => setDay(null)}
        onOpenRecord={(item) => {
          setDay(null)
          onClose()
          onOpenRecord(item)
        }}
      />
```

กล่องรายการงานในวัน: แสดงเมื่อเลือกวัน ส่งรายการของวันนั้น
กดปิด → ล้างวันที่เลือก / กดเปิดรายละเอียด → ปิดกล่อง ปิดปฏิทิน แล้วเรียก onOpenRecord

**บรรทัด 121–124**

```tsx
    </div>,
    document.body,
  )
}
```

ปิดกล่องปฏิทิน บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
