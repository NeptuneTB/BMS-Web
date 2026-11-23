/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าแรก (Home): รูปอาคาร ปุ่มเปิดปฏิทินรวม และตารางงานตรวจที่กำลังจะถึง
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/inspections.api.ts
 *   - api/query-keys.ts
 *   - components/calendar/CalendarModal.tsx
 *   - components/ui/Button.tsx
 *   - config/routes.ts
 *   - pages/home/UpcomingList.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { queryKeys } from '../../api/query-keys'
import { getUpcoming } from '../../api/inspections.api'
import homeImg from '../../assets/home.jpg'
import CalendarModal from '../../components/calendar/CalendarModal'
import Button from '../../components/ui/Button'
import { devicePath } from '../../config/routes'
import UpcomingList from './UpcomingList'

/** หน้า Home: รูปอาคาร + ปุ่ม "ปฏิทินหลัก" + งานที่กำลังจะมาถึง */
export default function Home() {
  const navigate = useNavigate()
  const [calendarOpen, setCalendarOpen] = useState(false)

  /** โหลดงานที่กำลังจะมาถึง */
  const { data: upcoming = [], isLoading } = useQuery({
    queryKey: [...queryKeys.records, 'upcoming'],
    queryFn: getUpcoming,
  })

  /** เปิดปฏิทินหลัก */
  function openMainCalendar() {
    setCalendarOpen(true)
  }

  return (
    <div className="card home">
      <div className="home-bar">
        <div className="home-hint">Building management system — ศูนย์ควบคุมอาคาร</div>
        <Button icon="calendar" iconSize={32} className="cal-main" title="เปิดปฏิทินหลัก (ทุกอุปกรณ์)" onClick={openMainCalendar}>
          ปฏิทินรวม
        </Button>
      </div>
      <img className="hero" src={homeImg} alt="ภาพถ่ายอาคาร" />
      <h2 className="sub-title">งานตรวจสอบที่กำลังจะมาถึง</h2>
      <UpcomingList
        items={upcoming.slice(0, 6)}
        loading={isLoading}
        onOpen={(n) => navigate(devicePath(n.device.cat, n.device.id, n.recordId))}
      />
      {calendarOpen && (
        <CalendarModal
          open
          onClose={() => setCalendarOpen(false)}
          title="ปฏิทินหลัก"
          label="ทุกอุปกรณ์ (UPS, Battery, Chiller, Electrical System)"
          onOpenRecord={(item) => navigate(devicePath(item.device.cat, item.device.id, item.id))}
        />
      )}
    </div>
  )
}
