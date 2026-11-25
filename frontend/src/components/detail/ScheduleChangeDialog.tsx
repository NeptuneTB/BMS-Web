import { useState } from 'react'
import { requestScheduleChange } from '../../api/inspections.api'
import { toast } from '../../hooks/useToast'
import type { MaintenanceRecord } from '../../types/record'
import { fmtDate } from '../../utils/date'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

type ScheduleChangeDialogProps = {
  record: MaintenanceRecord
  type: 'POSTPONE' | 'SKIP'
  /** ผู้มีสิทธิ์อนุมัติ: ยื่นแล้วมีผลทันที */
  direct: boolean
  onClose: () => void
  onDone: () => void
}

/** ขอเลื่อนรอบ (วันที่ใหม่ + เหตุผล) / ขอข้ามรอบ (เหตุผล) — ช่างยื่นให้ Admin อนุมัติ, Admin ทำได้ทันที */
export default function ScheduleChangeDialog({ record: r, type, direct, onClose, onDone }: ScheduleChangeDialogProps) {
  const [toDate, setToDate] = useState(r.date)
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)
  const postpone = type === 'POSTPONE'
  const title = `${direct ? '' : 'ขอ'}${postpone ? 'เลื่อนรอบ' : 'ข้ามรอบ'}`

  async function submit() {
    if (postpone && (!toDate || toDate === r.date)) return toast('กรุณาเลือกวันที่ใหม่', 'err')
    if (!reason.trim()) return toast('กรุณาระบุเหตุผล', 'err')
    setBusy(true)
    try {
      await requestScheduleChange(r.id, { type, toDate: postpone ? toDate : undefined, reason: reason.trim() })
      toast(direct ? `${title}แล้ว` : `ส่งคำขอแล้ว — รอ Admin อนุมัติ`)
      onDone()
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open
      title={title}
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" disabled={busy} onClick={submit}>
            {direct ? 'ยืนยัน' : 'ส่งคำขอ'}
          </Button>
        </>
      }
    >
      <div className="form-col">
        <p>
          รายการวันที่ {fmtDate(r.date)}
          {postpone
            ? ' — เลื่อนเฉพาะรอบนี้ รอบถัดไปยังนับจากวันที่ตามรอบเดิม'
            : ' — สถานะจะเป็น ข้ามรอบ และระบบสร้างรอบถัดไปให้ (ถ้าตั้งรอบไว้)'}
        </p>
        {postpone && (
          <label className="fld">
            วันที่ใหม่
            <input type="date" className="in" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          </label>
        )}
        <label className="fld">
          เหตุผล
          <textarea className="in" rows={3} maxLength={1000} value={reason} onChange={(e) => setReason(e.target.value)} />
        </label>
        {!direct && <p className="muted">Admin จะได้รับแจ้งเตือนและพิจารณาอนุมัติ</p>}
      </div>
    </Modal>
  )
}
