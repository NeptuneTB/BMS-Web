import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { getDashboard } from '../../api/dashboard.api'
import { queryKeys } from '../../api/query-keys'
import { WO_PRIORITY_TH, WO_STATUS_TH, statusToThai, type RecordStatusCode, type WorkOrderPriorityCode, type WorkOrderStatusCode } from '../../api/status-codes'
import StatusBadge from '../../components/ui/StatusBadge'
import { devicePath, ROUTES } from '../../config/routes'
import { usePermission } from '../../hooks/usePermission'
import type { DashboardItem } from '../../types/dashboard'
import { fmtDate } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'

/** ตัวเลข 1 ช่อง (คลิกได้ถ้ามีปลายทาง) */
function Stat({ value, label, tone, to }: { value: number | string; label: string; tone?: 'warn' | 'bad' | 'ok'; to?: string }) {
  const navigate = useNavigate()
  const body = (
    <>
      <div className="v">{value}</div>
      <div className="l">{label}</div>
    </>
  )
  return to ? (
    <button type="button" className={`stat ${tone ?? ''}`} onClick={() => navigate(to)}>
      {body}
    </button>
  ) : (
    <div className={`stat ${tone ?? ''}`}>{body}</div>
  )
}

/** ตารางรายการ Request (ใกล้ถึง / เลยกำหนด) */
function ItemTable({ items, empty }: { items: DashboardItem[]; empty: string }) {
  const navigate = useNavigate()
  if (!items.length) return <p className="muted">{empty}</p>
  return (
    <table className="simple-table">
      <tbody>
        {items.map((r) => (
          <tr key={r.id} className="row" tabIndex={0} onClick={() => navigate(devicePath(r.device.cat, r.device.id, r.id))}>
            <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(r.date)}</td>
            <td>
              {catLabel(r.device.cat)} · {devLabel(r.device)}
              {r.service && <div className="muted">{r.service}</div>}
            </td>
            <td className="num" style={{ whiteSpace: 'nowrap' }}>
              {r.days === 0 ? 'วันนี้' : r.days > 0 ? `อีก ${r.days} วัน` : <span className="field-err">เลย {-r.days} วัน</span>}
            </td>
            <td>
              <StatusBadge status={r.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Dashboard: งานค้าง / ใกล้ถึง / เลยกำหนด / รอยืนยัน / Work Order / รายหมวด */
export default function Dashboard() {
  const perm = usePermission()
  const { data: d, isLoading, error } = useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: getDashboard,
    refetchInterval: 60_000,
  })

  if (error) return <div className="card"><h1 className="page-title">Dashboard</h1><div className="notice err">{error instanceof Error ? error.message : 'โหลดข้อมูลไม่สำเร็จ'}</div></div>
  if (isLoading || !d) return <div className="card"><h1 className="page-title">Dashboard</h1><p className="page-body muted">กำลังโหลด...</p></div>

  const rq = d.requests
  const wo = d.workOrders
  const maxCat = Math.max(1, ...d.categories.map((c) => c.open))
  const statusRows = Object.entries(rq.byStatus).sort((a, b) => b[1] - a[1])

  return (
    <div className="card">
      <h1 className="page-title">Dashboard</h1>
      <div className="page-body">
        <div className="stat-grid">
          <Stat value={rq.open} label="งานค้าง (รอดำเนินการ / กำลังดำเนินการ)" />
          <Stat value={rq.dueThisWeek} label="ถึงกำหนดภายใน 7 วัน" tone="warn" />
          <Stat value={rq.overdue} label="เลยกำหนด" tone={rq.overdue ? 'bad' : 'ok'} />
          <Stat value={rq.pendingConfirmation} label="รอการยืนยัน" />
          <Stat
            value={rq.pendingScheduleChanges}
            label="คำขอเลื่อน / ข้ามรอบ รออนุมัติ"
            to={perm.canReviewSchedule() ? ROUTES.scheduleChanges : undefined}
          />
          <Stat
            value={rq.last30Days.completionRate == null ? '—' : `${rq.last30Days.completionRate}%`}
            label={`ทำเสร็จ (งานที่ถึงกำหนด 30 วันล่าสุด: ${rq.last30Days.total})`}
            tone="ok"
          />
          <Stat value={wo.open} label="Work Order ค้าง" to={ROUTES.workOrders} />
          <Stat value={wo.pendingCloseApproval} label="Work Order รออนุมัติปิด" to={ROUTES.workOrders} />
          <Stat value={wo.overdue} label="Work Order เลยกำหนดเสร็จ" tone={wo.overdue ? 'bad' : 'ok'} to={ROUTES.workOrders} />
        </div>

        <div className="dash-cols">
          <div className="dash-box">
            <h2>เลยกำหนด</h2>
            <ItemTable items={d.overdueList} empty="ไม่มีงานเลยกำหนด" />
          </div>
          <div className="dash-box">
            <h2>กำลังจะถึงกำหนด</h2>
            <ItemTable items={d.upcoming} empty="ไม่มีงานที่กำลังจะถึง" />
          </div>
          <div className="dash-box">
            <h2>งานค้างรายหมวด</h2>
            <table className="simple-table">
              <thead>
                <tr>
                  <th>หมวด</th>
                  <th className="num">อุปกรณ์</th>
                  <th>งานค้าง</th>
                  <th className="num">เลยกำหนด</th>
                </tr>
              </thead>
              <tbody>
                {d.categories.map((c) => (
                  <tr key={c.cat}>
                    <td>{catLabel(c.cat)}</td>
                    <td className="num">{c.devices}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <div className="bar" style={{ flex: 1 }}>
                          <span style={{ width: `${(c.open / maxCat) * 100}%` }} />
                        </div>
                        {c.open}
                      </div>
                    </td>
                    <td className={'num' + (c.overdue ? ' field-err' : '')}>{c.overdue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="dash-box">
            <h2>Request ตามสถานะ (ทั้งหมด)</h2>
            <table className="simple-table">
              <tbody>
                {statusRows.map(([s, n]) => (
                  <tr key={s}>
                    <td>
                      <StatusBadge status={statusToThai(s as RecordStatusCode)} />
                    </td>
                    <td className="num">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h2 style={{ marginTop: 18 }}>Work Order</h2>
            <table className="simple-table">
              <tbody>
                {Object.entries(wo.byStatus).map(([s, n]) => (
                  <tr key={s}>
                    <td>{WO_STATUS_TH[s as WorkOrderStatusCode] ?? s}</td>
                    <td className="num">{n}</td>
                  </tr>
                ))}
                {Object.entries(wo.openByPriority).map(([p, n]) => (
                  <tr key={p}>
                    <td className="muted">ค้าง · ความเร่งด่วน{WO_PRIORITY_TH[p as WorkOrderPriorityCode] ?? p}</td>
                    <td className="num">{n}</td>
                  </tr>
                ))}
                {!Object.keys(wo.byStatus).length && (
                  <tr>
                    <td className="muted">ยังไม่มี Work Order</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
