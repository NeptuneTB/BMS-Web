/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   กระดิ่งแจ้งเตือนมุมบน: แสดงจำนวนงานที่ใกล้ถึงกำหนด/เลยกำหนด กดแล้วเห็นรายการ
 *   และกดรายการเพื่อเปิดงานนั้น
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/notifications.api.ts
 *   - api/query-keys.ts
 *   - components/ui/Icon.tsx
 *   - components/ui/PopupMenu.tsx
 *   - config/routes.ts
 *   - types/notification.ts
 *   - utils/date.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/layout/Topbar.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { listNotifications } from '../../api/notifications.api'
import { queryKeys } from '../../api/query-keys'
import { devicePath } from '../../config/routes'
import type { NotificationItem } from '../../types/notification'
import { fmtDate } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'
import Icon from '../ui/Icon'
import PopupMenu from '../ui/PopupMenu'

/** ข้อความระยะห่างจากวันนี้ */
function dayLabel(diff: number) {
  if (diff === 0) return 'วันนี้'
  if (diff === 1) return 'พรุ่งนี้'
  return diff > 0 ? `อีก ${diff} วัน` : `เลยกำหนด ${-diff} วัน`
}

/** กระดิ่งแจ้งเตือน — แสดงรวมทั้งหมดทุกหน้า */
export default function NotificationBell() {
  const navigate = useNavigate()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  /** โหลดแจ้งเตือนรวมทั้งหมด */
  const { data: list = [] } = useQuery({
    queryKey: queryKeys.notifications,
    queryFn: listNotifications,
  })

  /** เปิดรายการจากแจ้งเตือน */
  function openRecord(n: NotificationItem) {
    setAnchor(null)
    navigate(devicePath(n.device.cat, n.device.id, n.recordId))
  }

  return (
    <>
      <button className="tb-btn bell" type="button" aria-label="Notifications" onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}>
        <Icon name="bell" size={34} />
        {list.length > 0 && <span className="bell-badge">{list.length > 9 ? '9+' : list.length}</span>}
      </button>
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="notif-menu">
        <div className="notif-head">
          <b>การแจ้งเตือน</b>
          <span>ทุกอุปกรณ์</span>
        </div>
        {!list.length && <div className="notif-empty">ไม่มีการตรวจสอบที่ใกล้ถึง</div>}
        {list.slice(0, 12).map((n) => (
          <button
            key={n.recordId}
            type="button"
            className={'notif' + (n.diff < 0 ? ' late' : n.diff === 0 ? ' now' : '')}
            onClick={() => openRecord(n)}
          >
            <div className="notif-top">
              <b>
                {catLabel(n.device.cat)} · {devLabel(n.device)}
              </b>
              <span className="notif-day">{dayLabel(n.diff)}</span>
            </div>
            <div className="notif-sub">
              {fmtDate(n.date)} · {n.service || 'Request'}
            </div>
            {n.device.hasDetail && (
              <div className="notif-sub">
                Model : {n.device.model || '----'}&nbsp;&nbsp; S/N : {n.device.sn || '----'}
              </div>
            )}
          </button>
        ))}
      </PopupMenu>
    </>
  )
}
