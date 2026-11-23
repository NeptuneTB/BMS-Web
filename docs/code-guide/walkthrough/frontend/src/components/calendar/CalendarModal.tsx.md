# `frontend/src/components/calendar/CalendarModal.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/calendar/CalendarModal.tsx`](../../../../../../../frontend/src/components/calendar/CalendarModal.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ปฏิทินรายเดือนเต็มจอ (ด้านขวาของเมนูซ้าย) — วันไหนมีงานจะมีป้าย "มีการตรวจสอบ" กดวันนั้นแล้วเห็นรายการงาน
ใช้ทั้ง "ปฏิทินหลัก" (ทุกอุปกรณ์ ในหน้า Home) และ "ปฏิทินอุปกรณ์" (เฉพาะอุปกรณ์เดียว ในแผงรายละเอียด)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (22 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 23**

```tsx
import { useMemo, useState } from 'react'
```

ดึง useMemo (จำผลคำนวณ) และ useState (เก็บค่า)

**บรรทัด 24**

```tsx
import { createPortal } from 'react-dom'
```

ดึงตัววาดไว้ท้ายหน้าเว็บ

**บรรทัด 25**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 26**

```tsx
import { getCalendarMonth } from '../../api/inspections.api'
```

ดึงฟังก์ชันของานทั้งเดือน

**บรรทัด 27**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 28**

```tsx
import { THAI_DOW, THAI_MONTHS } from '../../constants/date'
```

ดึงชื่อวันและชื่อเดือนภาษาไทย

**บรรทัด 29**

```tsx
import { useEscape } from '../../hooks/useEscape'
```

ดึงตัวช่วยปิดด้วย Esc

**บรรทัด 30**

```tsx
import type { RecordSummary } from '../../types/record'
```

ดึงนิยาม Request แบบย่อ

**บรรทัด 31**

```tsx
import { fmtDate, parseYmd, todayStr, ymd } from '../../utils/date'
```

ดึงตัวช่วยวันที่

**บรรทัด 32**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 33**

```tsx
import DayPopup from './DayPopup'
```

ดึงกล่องรายการงานในวัน

**บรรทัด 35**

```tsx
type CalendarModalProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 36**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 37**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 38–39**

```tsx
  /** เช่น "ปฏิทินหลัก" / "ปฏิทินอุปกรณ์" */
  title: string
```

title — หัวเรื่อง เช่น "ปฏิทินหลัก"

**บรรทัด 40–41**

```tsx
  /** ขอบเขต เช่น "ทุกอุปกรณ์ (...)" / "UPS · UPS 1" */
  label?: string
```

label — คำอธิบายขอบเขต เช่น "UPS · UPS 1"

**บรรทัด 42–43**

```tsx
  /** ไม่ระบุ = ทุกอุปกรณ์ */
  deviceId?: string
```

deviceId — อุปกรณ์ที่ดู (ไม่ใส่ = ทุกอุปกรณ์)

**บรรทัด 44–45**

```tsx
  /** เดือนเริ่มต้น (YYYY-MM-DD) */
  startDate?: string
```

startDate — เดือนที่แสดงตอนเปิด

**บรรทัด 46**

```tsx
  onOpenRecord: (item: RecordSummary) => void
```

onOpenRecord — ทำอะไรเมื่อกด "เปิดรายละเอียด" ของงาน

**บรรทัด 47**

```tsx
}
```

ปิดรายการ

**บรรทัด 49**

```tsx
const firstOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
```

ฟังก์ชันย่อ firstOfMonth: วันที่ 1 ของเดือนเดียวกับวันที่ที่ให้มา

**บรรทัด 51**

```tsx
/** ปฏิทินป๊อปอัพเต็มด้านขวาของ Sidebar: ปฏิทินหลัก (ทุกอุปกรณ์) หรือของอุปกรณ์เดียว */
```

คอมเมนต์

**บรรทัด 52**

```tsx
export default function CalendarModal({ open, onClose, title, label, deviceId, startDate, onOpenRecord }: CalendarModalProps) {
```

ประกาศชิ้นส่วน CalendarModal

**บรรทัด 53**

```tsx
  const [view, setView] = useState(() => firstOfMonth(startDate ? parseYmd(startDate) : new Date()))
```

เดือนที่กำลังดู — เริ่มจากเดือนของ startDate ถ้ามี ไม่งั้นเดือนนี้

**บรรทัด 54**

```tsx
  const [day, setDay] = useState<string | null>(null)
```

วันที่ที่กดเพื่อดูรายการ (null = ไม่ได้เปิด)

**บรรทัด 55**

```tsx
  useEscape(open, onClose)
```

กด Esc แล้วปิดปฏิทินได้

**บรรทัด 57–61**

```tsx
  const { data: recs = [] } = useQuery({
    queryKey: [...queryKeys.calendar, view.getFullYear(), view.getMonth() + 1, deviceId ?? 'all'],
    queryFn: () => getCalendarMonth(view.getFullYear(), view.getMonth() + 1, deviceId),
    enabled: open,
  })
```

โหลดงานทั้งเดือนที่กำลังดู (จำไว้ตาม ปี + เดือน + อุปกรณ์) โหลดเฉพาะตอนปฏิทินเปิดอยู่ (enabled)

**บรรทัด 63**

```tsx
  const byDate = useMemo(() => {
```

จัดกลุ่มงานตามวันที่ (คำนวณใหม่เฉพาะเมื่อรายการเปลี่ยน)

**บรรทัด 64**

```tsx
    const m: Record<string, RecordSummary[]> = {}
```

เตรียมกล่อง วันที่ → รายการงาน

**บรรทัด 65**

```tsx
    for (const r of recs) (m[r.date] ??= []).push(r)
```

วนทุกงาน ใส่ลงกลุ่มของวันที่นั้น (ถ้ายังไม่มีกลุ่ม สร้างใหม่)

**บรรทัด 66–67**

```tsx
    return m
  }, [recs])
```

ส่งผลกลับและปิด

**บรรทัด 69–70**

```tsx
  /** เดือนก่อน */
  const prevMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))
```

prevMonth — เลื่อนไปเดือนก่อน

**บรรทัด 71–72**

```tsx
  /** เดือนถัดไป */
  const nextMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))
```

nextMonth — เลื่อนไปเดือนถัดไป

**บรรทัด 73–74**

```tsx
  /** กลับเดือนนี้ */
  const goToday = () => setView(firstOfMonth(new Date()))
```

goToday — กลับมาเดือนปัจจุบัน

**บรรทัด 75–76**

```tsx
  /** คลิกช่องวันที่ -> ป๊อปอัพรายการวัน */
  const onDayClick = (date: string) => byDate[date]?.length && setDay(date)
```

onDayClick — กดช่องวันที่: ถ้าวันนั้นมีงาน เปิดกล่องรายการ

**บรรทัด 78**

```tsx
  if (!open) return null
```

ถ้าปฏิทินไม่ได้เปิด ไม่วาดอะไร

**บรรทัด 80**

```tsx
  // ตารางคงที่ 6 สัปดาห์ x 7 วัน เริ่มวันอาทิตย์
```

คอมเมนต์: ตารางมี 6 สัปดาห์ × 7 วันเสมอ เริ่มวันอาทิตย์

**บรรทัด 81**

```tsx
  const start = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay())
```

หาวันอาทิตย์ก่อนหรือตรงกับวันที่ 1 ของเดือน (วันแรกของตาราง)

**บรรทัด 82**

```tsx
  const today = todayStr()
```

วันนี้ (ใช้ไฮไลต์)

**บรรทัด 83**

```tsx
  const cells = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
```

สร้างรายการ 42 วันต่อเนื่องจากวันแรกของตาราง

**บรรทัด 85**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 86**

```tsx
    <div className="cal-overlay" role="dialog" aria-label="Calendar">
```

กล่องปฏิทินเต็มจอ

**บรรทัด 87**

```tsx
      <div className="cal-head">
```

ส่วนหัว

**บรรทัด 88–94**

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

**บรรทัด 95**

```tsx
        <div className="cal-nav">
```

ฝั่งขวาของหัว (ปุ่มเลื่อนเดือน)

**บรรทัด 96–98**

```tsx
          <button className="btn small" type="button" onClick={goToday}>
            วันนี้
          </button>
```

ปุ่ม "วันนี้"

**บรรทัด 99–101**

```tsx
          <button className="icon-btn" type="button" aria-label="เดือนก่อนหน้า" onClick={prevMonth}>
            <Icon name="left" size={22} />
          </button>
```

ปุ่มเดือนก่อน (ลูกศรซ้าย)

**บรรทัด 102–104**

```tsx
          <div className="cal-title">
            {THAI_MONTHS[view.getMonth()]} {view.getFullYear()}
          </div>
```

ชื่อเดือนภาษาไทยและปี (ค.ศ.)

**บรรทัด 105–107**

```tsx
          <button className="icon-btn" type="button" aria-label="เดือนถัดไป" onClick={nextMonth}>
            <Icon name="right" size={22} />
          </button>
```

ปุ่มเดือนถัดไป (ลูกศรขวา)

**บรรทัด 108–110**

```tsx
          <button className="icon-btn close" type="button" aria-label="ปิดปฏิทิน" onClick={onClose}>
            <Icon name="close" size={24} />
          </button>
```

ปุ่มปิดปฏิทิน

**บรรทัด 111–112**

```tsx
        </div>
      </div>
```

ปิดฝั่งขวาและปิดส่วนหัว

**บรรทัด 113**

```tsx
      <div className="cal-body">
```

ส่วนเนื้อปฏิทิน

**บรรทัด 114**

```tsx
        <div className="cal-grid">
```

ตาราง 7 คอลัมน์

**บรรทัด 115–119**

```tsx
          {THAI_DOW.map((d) => (
            <div key={d} className="cal-dow">
              {d}
            </div>
          ))}
```

แถวแรก: ชื่อวัน อา. ถึง ส.

**บรรทัด 120**

```tsx
          {cells.map((d) => {
```

วนทุกช่องวันที่ 42 ช่อง

**บรรทัด 121**

```tsx
            const key = ymd(d)
```

ข้อความวันที่ ปี-เดือน-วัน ของช่องนี้

**บรรทัด 122**

```tsx
            const has = !!byDate[key]?.length
```

วันนี้มีงานไหม

**บรรทัด 123**

```tsx
            const cls = ['cal-cell', d.getMonth() !== view.getMonth() && 'other', key === today && 'today', has && 'has'].filter(Boolean).join(' ')
```

สไตล์ของช่อง: cal-cell + other (ถ้าเป็นวันของเดือนอื่น สีจาง) + today (ถ้าเป็นวันนี้) + has (ถ้ามีงาน)

**บรรทัด 124–129**

```tsx
            return (
              <button key={key} type="button" className={cls} aria-label={`${fmtDate(key)}${has ? ' มีการตรวจสอบ' : ''}`} onClick={() => onDayClick(key)}>
                <span className="cal-num">{d.getDate()}</span>
                {has && <span className="cal-chip">มีการตรวจสอบ</span>}
              </button>
            )
```

วาดช่องเป็นปุ่ม: ตัวเลขวันที่ และป้าย "มีการตรวจสอบ" ถ้ามีงาน กดแล้วเรียก onDayClick (aria-label = คำอ่านสำหรับโปรแกรมอ่านหน้าจอ)

**บรรทัด 130–132**

```tsx
          })}
        </div>
      </div>
```

ปิดการวน ปิดตาราง และปิดส่วนเนื้อ

**บรรทัด 133–142**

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

**บรรทัด 143–146**

```tsx
    </div>,
    document.body,
  )
}
```

ปิดกล่องปฏิทิน บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
