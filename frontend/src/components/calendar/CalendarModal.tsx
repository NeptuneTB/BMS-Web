/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าต่างปฏิทินรายเดือน แสดงว่าวันไหนมีงานตรวจ (ใช้ทั้งปฏิทินรวมหน้า Home
 *   และปฏิทินของอุปกรณ์แต่ละตัว)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/inspections.api.ts
 *   - api/query-keys.ts
 *   - components/calendar/DayPopup.tsx
 *   - components/ui/Icon.tsx
 *   - constants/date.ts
 *   - hooks/useEscape.ts
 *   - types/record.ts
 *   - utils/date.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 *   - pages/home/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useQuery } from '@tanstack/react-query'
import { getCalendarMonth } from '../../api/inspections.api'
import { queryKeys } from '../../api/query-keys'
import { THAI_DOW, THAI_MONTHS } from '../../constants/date'
import { useEscape } from '../../hooks/useEscape'
import type { RecordSummary } from '../../types/record'
import { fmtDate, parseYmd, todayStr, ymd } from '../../utils/date'
import Icon from '../ui/Icon'
import DayPopup from './DayPopup'

type CalendarModalProps = {
  open: boolean
  onClose: () => void
  /** เช่น "ปฏิทินหลัก" / "ปฏิทินอุปกรณ์" */
  title: string
  /** ขอบเขต เช่น "ทุกอุปกรณ์ (...)" / "UPS · UPS 1" */
  label?: string
  /** ไม่ระบุ = ทุกอุปกรณ์ */
  deviceId?: string
  /** เดือนเริ่มต้น (YYYY-MM-DD) */
  startDate?: string
  onOpenRecord: (item: RecordSummary) => void
}

const firstOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)

/** ปฏิทินป๊อปอัพเต็มด้านขวาของ Sidebar: ปฏิทินหลัก (ทุกอุปกรณ์) หรือของอุปกรณ์เดียว */
export default function CalendarModal({ open, onClose, title, label, deviceId, startDate, onOpenRecord }: CalendarModalProps) {
  const [view, setView] = useState(() => firstOfMonth(startDate ? parseYmd(startDate) : new Date()))
  const [day, setDay] = useState<string | null>(null)
  useEscape(open, onClose)

  const { data: recs = [] } = useQuery({
    queryKey: [...queryKeys.calendar, view.getFullYear(), view.getMonth() + 1, deviceId ?? 'all'],
    queryFn: () => getCalendarMonth(view.getFullYear(), view.getMonth() + 1, deviceId),
    enabled: open,
  })

  const byDate = useMemo(() => {
    const m: Record<string, RecordSummary[]> = {}
    for (const r of recs) (m[r.date] ??= []).push(r)
    return m
  }, [recs])

  /** เดือนก่อน */
  const prevMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))
  /** เดือนถัดไป */
  const nextMonth = () => setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))
  /** กลับเดือนนี้ */
  const goToday = () => setView(firstOfMonth(new Date()))
  /** คลิกช่องวันที่ -> ป๊อปอัพรายการวัน */
  const onDayClick = (date: string) => byDate[date]?.length && setDay(date)

  if (!open) return null

  // ตารางคงที่ 6 สัปดาห์ x 7 วัน เริ่มวันอาทิตย์
  const start = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay())
  const today = todayStr()
  const cells = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))

  return createPortal(
    <div className="cal-overlay" role="dialog" aria-label="Calendar">
      <div className="cal-head">
        <div className="cal-head-l">
          <Icon name="calendar" size={26} />
          <div>
            <div className="cal-scope">{title}</div>
            <div className="cal-sub">{label}</div>
          </div>
        </div>
        <div className="cal-nav">
          <button className="btn small" type="button" onClick={goToday}>
            วันนี้
          </button>
          <button className="icon-btn" type="button" aria-label="เดือนก่อนหน้า" onClick={prevMonth}>
            <Icon name="left" size={22} />
          </button>
          <div className="cal-title">
            {THAI_MONTHS[view.getMonth()]} {view.getFullYear()}
          </div>
          <button className="icon-btn" type="button" aria-label="เดือนถัดไป" onClick={nextMonth}>
            <Icon name="right" size={22} />
          </button>
          <button className="icon-btn close" type="button" aria-label="ปิดปฏิทิน" onClick={onClose}>
            <Icon name="close" size={24} />
          </button>
        </div>
      </div>
      <div className="cal-body">
        <div className="cal-grid">
          {THAI_DOW.map((d) => (
            <div key={d} className="cal-dow">
              {d}
            </div>
          ))}
          {cells.map((d) => {
            const key = ymd(d)
            const has = !!byDate[key]?.length
            const cls = ['cal-cell', d.getMonth() !== view.getMonth() && 'other', key === today && 'today', has && 'has'].filter(Boolean).join(' ')
            return (
              <button key={key} type="button" className={cls} aria-label={`${fmtDate(key)}${has ? ' มีการตรวจสอบ' : ''}`} onClick={() => onDayClick(key)}>
                <span className="cal-num">{d.getDate()}</span>
                {has && <span className="cal-chip">มีการตรวจสอบ</span>}
              </button>
            )
          })}
        </div>
      </div>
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
    </div>,
    document.body,
  )
}
