import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { listWorkOrders, type WorkOrderFilter } from '../../api/work-orders.api'
import { queryKeys } from '../../api/query-keys'
import Button from '../../components/ui/Button'
import { WO_OPEN_STATUSES, WO_PRIORITY_CLASS, WO_STATUS_CLASS } from '../../constants/status'
import { usePermission } from '../../hooks/usePermission'
import type { WorkOrder } from '../../types/work-order'
import { fmtDate, todayStr } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'
import WorkOrderDetail from './WorkOrderDetail'
import WorkOrderForm from './WorkOrderForm'

type Tab = 'open' | 'mine' | 'approval' | 'closed' | 'all'

const TABS: { key: Tab; label: string; filter: WorkOrderFilter }[] = [
  { key: 'open', label: 'งานค้าง', filter: { status: WO_OPEN_STATUSES } },
  { key: 'mine', label: 'งานของฉัน', filter: { assignedTo: 'me', status: WO_OPEN_STATUSES } },
  { key: 'approval', label: 'รออนุมัติปิดงาน', filter: { status: ['รออนุมัติปิดงาน'] } },
  { key: 'closed', label: 'ปิด / ยกเลิก', filter: { status: ['ปิดงาน', 'ยกเลิก'] } },
  { key: 'all', label: 'ทั้งหมด', filter: {} },
]

/** Work Order: รายการ (กรองตามสถานะ / งานของฉัน / ค้นหา) + เปิดงาน + แผงรายละเอียด (?id=) */
export default function WorkOrders() {
  const perm = usePermission()
  const [params, setParams] = useSearchParams()
  const [tab, setTab] = useState<Tab>('open')
  const [q, setQ] = useState('')
  const selected = params.get('id')
  const creating = params.get('new') === '1'

  const tabs = TABS.filter((t) => (t.key === 'approval' ? perm.canManageWorkOrders() : t.key === 'mine' ? perm.canWorkOnWorkOrder() : true))
  const current = tabs.find((t) => t.key === tab) ?? tabs[0]

  const { data: rows = [], isLoading, error } = useQuery({
    queryKey: [...queryKeys.workOrders, 'list', current.key, q],
    queryFn: () => listWorkOrders({ ...current.filter, q: q.trim() || undefined }),
  })

  const open = (id: string | null) => setParams(id ? { id } : {})
  const today = todayStr()
  const late = (w: WorkOrder) => !!w.dueDate && w.dueDate < today && WO_OPEN_STATUSES.includes(w.status)

  return (
    <div className="card">
      <div className="title-row">
        <h1 className="page-title">Work Order</h1>
        {perm.canCreateWorkOrder() && (
          <Button icon="plus" className="add-btn" onClick={() => setParams({ new: '1' })}>
            เปิดงานซ่อม
          </Button>
        )}
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={t.key === current.key} className={'tab' + (t.key === current.key ? ' active' : '')} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="toolbar">
        <input className="in" type="search" placeholder="ค้นหา เลขที่ / หัวข้อ / อุปกรณ์" value={q} onChange={(e) => setQ(e.target.value)} style={{ minWidth: 280 }} />
      </div>

      {error && <div className="notice err">{error instanceof Error ? error.message : 'โหลดข้อมูลไม่สำเร็จ'}</div>}
      <div className="page-body">
        <table className="simple-table">
          <thead>
            <tr>
              <th>เลขที่</th>
              <th>อุปกรณ์</th>
              <th>หัวข้อ</th>
              <th>ความเร่งด่วน</th>
              <th>สถานะ</th>
              <th>ผู้รับผิดชอบ</th>
              <th>กำหนดเสร็จ</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((w) => (
                <tr
                  key={w.id}
                  className={'row' + (selected === w.id ? ' sel' : '')}
                  tabIndex={0}
                  onClick={() => open(w.id)}
                  onKeyDown={(e) => e.key === 'Enter' && open(w.id)}
                >
                  <td>
                    <b>{w.code}</b>
                  </td>
                  <td>
                    {catLabel(w.equipment.cat)} · {devLabel(w.equipment)}
                  </td>
                  <td>{w.title}</td>
                  <td>
                    <span className={`badge ${WO_PRIORITY_CLASS[w.priority]}`}>{w.priority}</span>
                  </td>
                  <td>
                    <span className={`badge ${WO_STATUS_CLASS[w.status]}`}>{w.status}</span>
                  </td>
                  <td>{w.assignedTo?.name ?? <span className="muted">ยังไม่มอบหมาย</span>}</td>
                  <td className={late(w) ? 'field-err' : undefined}>
                    {w.dueDate ? fmtDate(w.dueDate) : '—'}
                    {late(w) && ' (เลยกำหนด)'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="muted">
                  {isLoading ? 'กำลังโหลด...' : 'ไม่มี Work Order'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {creating && (
        <WorkOrderForm
          equipmentId={params.get('equipmentId') ?? undefined}
          requestId={params.get('requestId') ?? undefined}
          onClose={() => setParams({})}
          onDone={(id) => open(id)}
        />
      )}
      {selected && !creating && <WorkOrderDetail key={selected} workOrderId={selected} onClose={() => open(null)} />}
    </div>
  )
}
