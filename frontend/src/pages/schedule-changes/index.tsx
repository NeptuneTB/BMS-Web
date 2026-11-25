import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { listAllScheduleChanges, reviewScheduleChange, type ScheduleChangeWithDevice } from '../../api/inspections.api'
import { queryKeys } from '../../api/query-keys'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { devicePath } from '../../config/routes'
import { toast } from '../../hooks/useToast'
import type { ScheduleChange } from '../../types/record'
import { fmtDate } from '../../utils/date'
import { catLabel, devLabel } from '../../utils/labels'

const STATUS_TH: Record<ScheduleChange['status'], string> = { PENDING: 'รออนุมัติ', APPROVED: 'อนุมัติแล้ว', REJECTED: 'ไม่อนุมัติ' }
const STATUS_CLASS: Record<ScheduleChange['status'], string> = { PENDING: 'st-review', APPROVED: 'st-done', REJECTED: 'st-cancel' }

/** คำขอเลื่อน / ข้ามรอบ: Admin อนุมัติ / ปฏิเสธ (open-questions ข้อ 5) */
export default function ScheduleChanges() {
  const qc = useQueryClient()
  const [status, setStatus] = useState<ScheduleChange['status'] | ''>('PENDING')
  const [reviewing, setReviewing] = useState<{ c: ScheduleChangeWithDevice; approve: boolean } | null>(null)
  const [note, setNote] = useState('')

  const { data: rows = [], isLoading, error } = useQuery({
    queryKey: [...queryKeys.records, 'schedule-changes', status],
    queryFn: () => listAllScheduleChanges(status || undefined),
  })

  async function submit() {
    if (!reviewing) return
    try {
      await reviewScheduleChange(reviewing.c.id, reviewing.approve, note.trim() || undefined)
      toast(reviewing.approve ? 'อนุมัติแล้ว' : 'ปฏิเสธแล้ว')
      setReviewing(null)
      setNote('')
      qc.invalidateQueries({ queryKey: queryKeys.records })
      qc.invalidateQueries({ queryKey: queryKeys.calendar })
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
  }

  const tabs: { key: ScheduleChange['status'] | ''; label: string }[] = [
    { key: 'PENDING', label: 'รออนุมัติ' },
    { key: 'APPROVED', label: 'อนุมัติแล้ว' },
    { key: 'REJECTED', label: 'ไม่อนุมัติ' },
    { key: '', label: 'ทั้งหมด' },
  ]

  return (
    <div className="card">
      <h1 className="page-title">คำขอเลื่อน / ข้ามรอบ</h1>
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t.key || 'all'} type="button" className={'tab' + (status === t.key ? ' active' : '')} onClick={() => setStatus(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      {error && <div className="notice err">{error instanceof Error ? error.message : 'โหลดข้อมูลไม่สำเร็จ'}</div>}
      <div className="page-body">
        <table className="simple-table">
          <thead>
            <tr>
              <th>ยื่นเมื่อ</th>
              <th>อุปกรณ์</th>
              <th>คำขอ</th>
              <th>เหตุผล</th>
              <th>ผู้ยื่น</th>
              <th>สถานะ</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((c) => (
                <tr key={c.id}>
                  <td>{new Date(c.createdAt).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</td>
                  <td>
                    <Link to={devicePath(c.device.cat, c.device.id, c.requestId)}>
                      {catLabel(c.device.cat)} · {devLabel(c.device)}
                    </Link>
                  </td>
                  <td>{c.type === 'POSTPONE' ? `เลื่อน ${fmtDate(c.fromDate)} → ${fmtDate(c.toDate ?? '')}` : `ข้ามรอบ ${fmtDate(c.fromDate)}`}</td>
                  <td>{c.reason}</td>
                  <td>{c.requestedBy}</td>
                  <td>
                    <span className={`badge ${STATUS_CLASS[c.status]}`}>{STATUS_TH[c.status]}</span>
                    {c.reviewedBy && (
                      <div className="muted">
                        โดย {c.reviewedBy}
                        {c.reviewNote && ` — ${c.reviewNote}`}
                      </div>
                    )}
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {c.status === 'PENDING' && (
                      <>
                        <Button variant="small primary" onClick={() => setReviewing({ c, approve: true })}>
                          อนุมัติ
                        </Button>{' '}
                        <Button variant="small" onClick={() => setReviewing({ c, approve: false })}>
                          ปฏิเสธ
                        </Button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="muted">
                  {isLoading ? 'กำลังโหลด...' : 'ไม่มีคำขอ'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {reviewing && (
        <Modal
          open
          title={reviewing.approve ? 'อนุมัติคำขอ' : 'ปฏิเสธคำขอ'}
          onClose={() => setReviewing(null)}
          footer={
            <>
              <Button onClick={() => setReviewing(null)}>Cancel</Button>
              <Button variant={reviewing.approve ? 'primary' : 'danger'} onClick={submit}>
                {reviewing.approve ? 'อนุมัติ' : 'ปฏิเสธ'}
              </Button>
            </>
          }
        >
          <p>
            {reviewing.c.type === 'POSTPONE' ? `เลื่อนเป็น ${fmtDate(reviewing.c.toDate ?? '')}` : 'ข้ามรอบนี้'} — {devLabel(reviewing.c.device)}
          </p>
          <label className="fld">
            หมายเหตุถึงผู้ยื่น (ไม่บังคับ)
            <textarea className="in" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
        </Modal>
      )}
    </div>
  )
}
