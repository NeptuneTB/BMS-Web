import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { queryKeys } from '../../api/query-keys'
import {
  addWorkOrderComment,
  assignWorkOrder,
  deleteWorkOrderAttachment,
  downloadWorkOrderAttachment,
  getWorkOrder,
  listAssignees,
  updateWorkOrder,
  uploadWorkOrderAttachment,
  workOrderAction,
  type WorkOrderAction,
} from '../../api/work-orders.api'
import EmptyState from '../../components/common/EmptyState'
import AttachmentsSection from '../../components/detail/AttachmentsSection'
import KvRow from '../../components/detail/KvRow'
import SectionHeader from '../../components/detail/SectionHeader'
import SlidePanel from '../../components/detail/SlidePanel'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import StatusBadge from '../../components/ui/StatusBadge'
import { devicePath } from '../../config/routes'
import { WO_OPEN_STATUSES, WO_PRIORITIES, WO_PRIORITY_CLASS, WO_STATUS_CLASS } from '../../constants/status'
import { useAuth } from '../../hooks/useAuth'
import { usePermission } from '../../hooks/usePermission'
import { toast } from '../../hooks/useToast'
import type { WorkOrderDetail as Detail, WorkOrderPriority } from '../../types/work-order'
import { fmtDate } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'

type WorkOrderDetailProps = {
  workOrderId: string
  onClose: () => void
}

/** ปุ่มเปลี่ยนสถานะ: ข้อความ / ต้องกรอกอะไร */
const ACTIONS: Record<WorkOrderAction, { label: string; input?: 'note' | 'repair'; ask?: string; variant?: string }> = {
  start: { label: 'เริ่มงาน', variant: 'primary' },
  hold: { label: 'พักงาน', input: 'note', ask: 'เหตุผลที่พักงาน' },
  'request-close': { label: 'ขอปิดงาน', input: 'repair', ask: 'ผลการซ่อม', variant: 'primary' },
  'approve-close': { label: 'อนุมัติปิดงาน', variant: 'primary' },
  'reject-close': { label: 'ส่งกลับแก้ไข', input: 'note', ask: 'สิ่งที่ต้องแก้ไข' },
  close: { label: 'ปิดงานทันที', input: 'repair', ask: 'ผลการซ่อม' },
  cancel: { label: 'ยกเลิกงาน', input: 'note', ask: 'เหตุผลที่ยกเลิก', variant: 'danger' },
}

/** ข้อความในประวัติ */
const EVENT_LABEL: Record<string, string> = {
  created: 'เปิดงาน',
  assigned: 'มอบหมายงาน',
  updated: 'แก้ไขรายละเอียด',
  comment: 'บันทึกความคืบหน้า',
  ...Object.fromEntries(Object.entries(ACTIONS).map(([k, v]) => [k, v.label])),
}

/** แผงรายละเอียด Work Order: ข้อมูล / มอบหมาย / เปลี่ยนสถานะ / ไฟล์แนบ / ประวัติ */
export default function WorkOrderDetail({ workOrderId, onClose }: WorkOrderDetailProps) {
  const qc = useQueryClient()
  const perm = usePermission()
  const { user } = useAuth()
  const manager = perm.canManageWorkOrders()
  const [pending, setPending] = useState<WorkOrderAction | null>(null)
  const [text, setText] = useState('')
  const [comment, setComment] = useState('')
  const [draft, setDraft] = useState<{ title: string; description: string; priority: WorkOrderPriority; dueDate: string } | null>(null)

  const { data: w, isLoading, error } = useQuery({
    queryKey: [...queryKeys.workOrders, workOrderId],
    queryFn: () => getWorkOrder(workOrderId),
  })
  const { data: assignees = [] } = useQuery({
    queryKey: [...queryKeys.workOrders, 'assignees'],
    queryFn: listAssignees,
    enabled: manager,
  })

  const reload = () => {
    qc.invalidateQueries({ queryKey: queryKeys.workOrders })
    qc.invalidateQueries({ queryKey: queryKeys.records })
    qc.invalidateQueries({ queryKey: queryKeys.notifications })
  }

  async function run(fn: () => Promise<void>, ok: string) {
    try {
      await fn()
      toast(ok)
      reload()
      return true
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
      return false
    }
  }

  /** ปุ่มเปลี่ยนสถานะ: ถ้าต้องกรอกข้อความเปิด modal ก่อน */
  function startAction(a: WorkOrderAction) {
    if (ACTIONS[a].input) {
      setText(ACTIONS[a].input === 'repair' ? (w?.repairNotes ?? '') : '')
      setPending(a)
    } else void run(() => workOrderAction(workOrderId, a), `${ACTIONS[a].label}แล้ว`)
  }

  async function confirmAction() {
    if (!pending) return
    const a = ACTIONS[pending]
    if (!text.trim()) return toast(`กรุณากรอก${a.ask}`, 'err')
    const body = a.input === 'repair' ? { repairNotes: text.trim() } : { note: text.trim() }
    if (await run(() => workOrderAction(workOrderId, pending, body), `${a.label}แล้ว`)) setPending(null)
  }

  if (isLoading || !w)
    return (
      <SlidePanel open onClose={onClose}>
        <EmptyState message={error instanceof Error ? error.message : 'กำลังโหลด...'} />
      </SlidePanel>
    )

  const d: Detail = w
  const me = user?.id
  const assignee = d.assignedTo?.id === me
  const isOpen = WO_OPEN_STATUSES.includes(d.status)
  const worker = perm.canWorkOnWorkOrder() && (assignee || manager || (!d.assignedTo && d.status === 'เปิดงาน'))
  // ปุ่มที่กดได้ตามสถานะ + สิทธิ์ (backend ตรวจซ้ำ)
  const available: WorkOrderAction[] = []
  if (worker && ['เปิดงาน', 'มอบหมายแล้ว', 'พักงาน'].includes(d.status)) available.push('start')
  if ((assignee || manager) && d.status === 'กำลังดำเนินการ') available.push('hold', 'request-close')
  if (manager && d.status === 'รออนุมัติปิดงาน') available.push('approve-close', 'reject-close')
  if (manager && isOpen && d.status !== 'รออนุมัติปิดงาน') available.push('close')
  if (manager && isOpen) available.push('cancel')
  const canFiles = isOpen && (manager || assignee || d.createdBy.id === me)
  const canEdit = isOpen && (manager || (d.createdBy.id === me && d.status === 'เปิดงาน'))

  async function saveEdit() {
    if (!draft) return
    if (!draft.title.trim()) return toast('กรุณากรอกหัวข้อ', 'err')
    if (
      await run(
        () => updateWorkOrder(workOrderId, { ...draft, title: draft.title.trim(), dueDate: draft.dueDate || null }),
        'บันทึกแล้ว',
      )
    )
      setDraft(null)
  }

  return (
    <SlidePanel
      open
      onClose={onClose}
      head={
        <>
          <b className="p-date">{d.code}</b>
          <span className={`badge ${WO_STATUS_CLASS[d.status]}`}>{d.status}</span>
        </>
      }
    >
      <div className="p-devname">
        {catLabel(d.equipment.cat)} · {devLabel(d.equipment)}
      </div>

      {!!available.length && (
        <div className="sec-actions" style={{ padding: '0 0 12px', flexWrap: 'wrap', display: 'flex', gap: 8 }}>
          {available.map((a) => (
            <Button key={a} variant={`small ${ACTIONS[a].variant ?? ''}`} onClick={() => startAction(a)}>
              {ACTIONS[a].label}
            </Button>
          ))}
        </div>
      )}

      <section className="sec">
        <SectionHeader
          title="Work Order"
          editable={canEdit}
          editing={!!draft}
          onEdit={() => setDraft({ title: d.title, description: d.description, priority: d.priority, dueDate: d.dueDate ?? '' })}
          onSave={saveEdit}
          onCancel={() => setDraft(null)}
        />
        <table className="kv">
          <tbody>
            <KvRow label="หัวข้อ">
              {draft ? <input className="in" maxLength={200} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /> : d.title}
            </KvRow>
            <KvRow label="รายละเอียด" className="tall">
              {draft ? (
                <textarea className="in" rows={4} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
              ) : (
                <div className="pre">{d.description}</div>
              )}
            </KvRow>
            <KvRow label="ความเร่งด่วน">
              {draft ? (
                <select className="in" value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value as WorkOrderPriority })}>
                  {WO_PRIORITIES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              ) : (
                <span className={`badge ${WO_PRIORITY_CLASS[d.priority]}`}>{d.priority}</span>
              )}
            </KvRow>
            <KvRow label="กำหนดเสร็จ">
              {draft ? <input type="date" className="in" value={draft.dueDate} onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })} /> : d.dueDate ? fmtDate(d.dueDate) : '—'}
            </KvRow>
            <KvRow label="ผู้รับผิดชอบ">
              {manager && isOpen && d.status !== 'รออนุมัติปิดงาน' ? (
                <select
                  className="in"
                  value={d.assignedTo?.id ?? ''}
                  onChange={(e) => e.target.value && void run(() => assignWorkOrder(workOrderId, e.target.value), 'มอบหมายงานแล้ว')}
                >
                  <option value="">ยังไม่มอบหมาย</option>
                  {assignees.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.username})
                    </option>
                  ))}
                </select>
              ) : (
                (d.assignedTo?.name ?? 'ยังไม่มอบหมาย')
              )}
            </KvRow>
            <KvRow label="เปิดโดย">
              {d.createdBy.name} · {fmtDate(new Date(d.createdAt).toISOString().slice(0, 10))}
            </KvRow>
            {d.request && (
              <KvRow label="Request">
                <Link to={devicePath(d.equipment.cat, d.equipment.id, d.request.id)}>
                  {fmtDate(d.request.date)}
                </Link>{' '}
                <StatusBadge status={d.request.status} />
              </KvRow>
            )}
            <KvRow label="ผลการซ่อม" className="tall">
              <div className="pre">{d.repairNotes || '—'}</div>
            </KvRow>
            {d.closedBy && (
              <KvRow label="ปิดงานโดย">
                {d.closedBy} · {d.closedAt ? fmtDate(new Date(d.closedAt).toISOString().slice(0, 10)) : ''}
              </KvRow>
            )}
          </tbody>
        </table>
      </section>

      <AttachmentsSection
        title="ไฟล์แนบ"
        images={d.images}
        files={d.files}
        canEdit={canFiles}
        zipName={d.code}
        upload={(kind, f) => uploadWorkOrderAttachment(workOrderId, kind, f)}
        download={(a) => downloadWorkOrderAttachment(workOrderId, a.id)}
        remove={(a) => deleteWorkOrderAttachment(workOrderId, a.id)}
        onChanged={reload}
      />

      <section className="sec">
        <SectionHeader title="ประวัติ" />
        {(manager || assignee || d.createdBy.id === me) && isOpen && (
          <div className="form-row">
            <textarea className="in" rows={2} style={{ flex: 1 }} placeholder="บันทึกความคืบหน้า" value={comment} onChange={(e) => setComment(e.target.value)} />
            <Button
              variant="small"
              onClick={async () => {
                if (!comment.trim()) return
                if (await run(() => addWorkOrderComment(workOrderId, comment.trim()), 'บันทึกแล้ว')) setComment('')
              }}
            >
              บันทึก
            </Button>
          </div>
        )}
        <ul className="timeline">
          {[...d.events].reverse().map((e) => (
            <li key={e.id}>
              <div>
                <b>{EVENT_LABEL[e.action] ?? e.action}</b>
                {e.toStatus && e.fromStatus && e.fromStatus !== e.toStatus && <span className="muted"> → {e.toStatus}</span>}
              </div>
              <div className="t-meta">
                {e.actor ?? 'ระบบ'} · {new Date(e.createdAt).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })}
              </div>
              {e.note && <div className="t-note">{e.note}</div>}
            </li>
          ))}
        </ul>
      </section>

      {pending && (
        <Modal
          open
          title={ACTIONS[pending].label}
          onClose={() => setPending(null)}
          footer={
            <>
              <Button onClick={() => setPending(null)}>Cancel</Button>
              <Button variant={ACTIONS[pending].variant ?? 'primary'} onClick={confirmAction}>
                {ACTIONS[pending].label}
              </Button>
            </>
          }
        >
          <label className="fld">
            {ACTIONS[pending].ask}
            <textarea className="in" rows={4} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          {pending === 'request-close' && <p className="muted">ส่งให้ Admin อนุมัติปิดงาน — แนบรูป / เอกสารผลการซ่อมก่อนส่งได้</p>}
        </Modal>
      )}
    </SlidePanel>
  )
}
