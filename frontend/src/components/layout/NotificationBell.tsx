import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { listNotifications, markAllNotificationsRead, markNotificationRead } from '../../api/notifications.api'
import { queryKeys } from '../../api/query-keys'
import { devicePath, workOrderPath } from '../../config/routes'
import type { BellNotification } from '../../types/notification'
import Icon from '../ui/Icon'
import PopupMenu from '../ui/PopupMenu'

/** เวลาที่แจ้ง เช่น "5 นาทีที่แล้ว" */
function ago(ms: number) {
  const m = Math.floor((Date.now() - ms) / 60000)
  if (m < 1) return 'เมื่อสักครู่'
  if (m < 60) return `${m} นาทีที่แล้ว`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h} ชั่วโมงที่แล้ว`
  return `${Math.floor(h / 24)} วันที่แล้ว`
}

/** สีขอบซ้ายตามชนิด */
function kindClass(n: BellNotification) {
  if (n.type === 'OVERDUE') return ' late'
  if (n.type === 'PENDING_CONFIRMATION' || n.type === 'SCHEDULE_CHANGE_REQUESTED' || n.type === 'WORK_ORDER_CLOSE_REQUESTED') return ' review'
  if (n.type === 'DUE_SOON' && n.request?.date === new Date().toISOString().slice(0, 10)) return ' now'
  return ''
}

/** กระดิ่งแจ้งเตือน — แสดงรวมทั้งหมดทุกหน้า (ตามกฎแจ้งเตือนที่ Admin ตั้งไว้) */
export default function NotificationBell() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  /** โหลดแจ้งเตือน (ทุก 1 นาที) */
  const { data } = useQuery({
    queryKey: queryKeys.notifications,
    queryFn: listNotifications,
    refetchInterval: 60_000,
  })
  const list = data?.items ?? []
  const unread = data?.unread ?? 0
  const reload = () => qc.invalidateQueries({ queryKey: queryKeys.notifications })

  /** เปิดรายการ / Work Order จากแจ้งเตือน และทำเครื่องหมายว่าอ่านแล้ว */
  function open(n: BellNotification) {
    setAnchor(null)
    if (!n.readAt) void markNotificationRead(n.id).then(reload)
    if (n.workOrder) navigate(workOrderPath(n.workOrder.id))
    else if (n.request) navigate(devicePath(n.request.device.cat, n.request.device.id, n.request.id))
  }

  async function readAll() {
    await markAllNotificationsRead()
    reload()
  }

  return (
    <>
      <button className="tb-btn bell" type="button" aria-label="Notifications" onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}>
        <Icon name="bell" size={34} />
        {unread > 0 && <span className="bell-badge">{unread > 9 ? '9+' : unread}</span>}
      </button>
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="notif-menu">
        <div className="notif-head notif-head-row">
          <div>
            <b>การแจ้งเตือน</b>
            <span>{unread ? `ยังไม่อ่าน ${unread} รายการ` : 'อ่านครบแล้ว'}</span>
          </div>
          {unread > 0 && (
            <button type="button" className="lnk-btn" onClick={readAll}>
              อ่านทั้งหมด
            </button>
          )}
        </div>
        {!list.length && <div className="notif-empty">ไม่มีการแจ้งเตือน</div>}
        {list.map((n) => (
          <button key={n.id} type="button" className={'notif' + kindClass(n) + (n.readAt ? ' read' : '')} onClick={() => open(n)}>
            <div className="notif-top">
              <b>{n.title}</b>
              <span className="notif-day">{ago(n.createdAt)}</span>
            </div>
            {n.body && <div className="notif-sub">{n.body}</div>}
          </button>
        ))}
      </PopupMenu>
    </>
  )
}
