import { MAX_RECURRENCE_INTERVAL } from '@bms/shared'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { reviewScheduleChange } from '../../../api/inspections.api'
import { woStatusToThai } from '../../../api/status-codes'
import { workOrderPath } from '../../../config/routes'
import { ADMIN_ONLY_STATUSES, AUTO_CONFIRM_UNITS, autoConfirmLabel, RECURRENCE_UNITS, recurrenceLabel, STATUSES } from '../../../constants/status'
import type { Device } from '../../../types/device'
import type { MaintenanceRecord, RecordStatus, RecurrenceUnit } from '../../../types/record'
import { toast } from '../../../hooks/useToast'
import { equipmentDetailSchema } from '../../../schemas/equipment.schema'
import { fmtDate, pad2, ymd } from '../../../utils/date'
import StatusBadge from '../../ui/StatusBadge'
import KvRow from '../KvRow'
import SectionHeader from '../SectionHeader'

export type RequestPatch = Pick<MaintenanceRecord, 'date' | 'service' | 'description' | 'location' | 'status' | 'autoConfirmHours'> & {
  /** Model / S/N เก็บที่อุปกรณ์ (เฉพาะอุปกรณ์ที่มีแถว Detail) */
  device?: Pick<Device, 'model' | 'sn'>
  /** รอบตรวจ (ส่งเฉพาะเมื่อเปลี่ยน — null = ยกเลิกรอบ) */
  recurrenceUnit?: RecurrenceUnit | null
  recurrenceInterval?: number | null
}

type RequestSectionProps = {
  record: MaintenanceRecord
  device: Device
  canEdit: boolean
  /** Admin / Super Admin — ตั้งสถานะ เสร็จสิ้น ได้ */
  canApprove: boolean
  onSave: (patch: RequestPatch) => Promise<void>
  /** ผู้มีสิทธิ์อนุมัติคำขอเลื่อน / ข้ามรอบ */
  canReviewSchedule?: boolean
  /** หลังอนุมัติ / ปฏิเสธคำขอ */
  onChanged?: () => void
}

/** เวลาที่จะยืนยันอัตโนมัติ (null = ไม่มี) */
function autoConfirmDue(r: MaintenanceRecord) {
  if (r.status !== 'รอการยืนยัน' || !r.autoConfirmHours || !r.submittedAt) return null
  const d = new Date(r.submittedAt + r.autoConfirmHours * 3600e3)
  return `${fmtDate(ymd(d))} ${pad2(d.getHours())}:${pad2(d.getMinutes())} น.`
}

/** แปลงชั่วโมงเป็น จำนวน + หน่วย สำหรับช่องแก้ไข */
const splitHours = (h?: number | null) => (!h ? { amount: '', unit: 'day' } : h % 24 === 0 ? { amount: String(h / 24), unit: 'day' } : { amount: String(h), unit: 'hour' })

/** ส่วน Request: Detail (Model / S/N), Service, Description, Location, Work Status, ยืนยันงาน */
export default function RequestSection({ record: r, device: d, canEdit, canApprove, onSave, canReviewSchedule, onChanged }: RequestSectionProps) {
  const [draft, setDraft] = useState<RequestPatch | null>(null)
  const [rec, setRec] = useState({ unit: '' as RecurrenceUnit | '', interval: '1' })
  const [auto, setAuto] = useState(splitHours(r.autoConfirmHours))
  /** ข้อความผิดพลาดใต้ช่อง Model / S/N / Location (จาก equipmentDetailSchema) */
  const [errors, setErrors] = useState<Partial<Record<'model' | 'sn' | 'location', string>>>({})
  const [saving, setSaving] = useState(false)
  const set = (patch: Partial<RequestPatch>) => setDraft((p) => (p ? { ...p, ...patch } : p))

  function startEdit() {
    setDraft({
      date: r.date,
      service: r.service,
      description: r.description,
      location: r.location,
      status: r.status,
      device: d.hasDetail ? { model: d.model, sn: d.sn } : undefined,
      autoConfirmHours: r.autoConfirmHours ?? null,
    })
    setErrors({})
    setAuto(splitHours(r.autoConfirmHours))
    setRec({ unit: r.recurrence?.unit ?? '', interval: String(r.recurrence?.interval ?? 1) })
  }

  /** อนุมัติ / ปฏิเสธคำขอเลื่อน-ข้ามรอบที่ค้างอยู่ */
  async function review(approve: boolean) {
    if (!r.pendingChange) return
    try {
      await reviewScheduleChange(r.pendingChange.id, approve)
      toast(approve ? 'อนุมัติคำขอแล้ว' : 'ปฏิเสธคำขอแล้ว')
      onChanged?.()
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
  }

  /** เปลี่ยนเวลายืนยันอัตโนมัติ (จำนวนว่าง = ปิด) */
  function setAutoConfirm(next: { amount: string; unit: string }) {
    setAuto(next)
    const unit = AUTO_CONFIRM_UNITS.find((u) => u.key === next.unit)!
    const h = Math.round(Number(next.amount) * unit.hours)
    set({ autoConfirmHours: next.amount && h > 0 ? h : null })
  }

  // ช่างตั้ง เสร็จสิ้น เองไม่ได้ (ต้องส่งเป็น รอการยืนยัน) — ยกเว้นงานที่เสร็จสิ้นอยู่แล้ว
  const statusOptions = STATUSES.filter((s) => canApprove || !ADMIN_ONLY_STATUSES.includes(s) || s === r.status)
  const due = autoConfirmDue(r)

  async function save() {
    if (!draft) return
    if (!draft.date) return toast('กรุณาระบุวันที่', 'err')
    // ตรวจ Model / S/N / Location ด้วย schema กลาง (อุปกรณ์ที่ไม่มีแถว Detail ส่ง Model / S/N เป็นค่าว่าง)
    const check = equipmentDetailSchema.safeParse({ model: draft.device?.model ?? '', sn: draft.device?.sn ?? '', location: draft.location })
    if (!check.success) {
      const next: typeof errors = {}
      for (const issue of check.error.issues) {
        const key = issue.path[0] as keyof typeof errors
        next[key] ??= issue.message
      }
      setErrors(next)
      return toast(check.error.issues[0].message, 'err')
    }
    setErrors({})
    const { model, sn, location } = check.data
    // รอบตรวจ: ส่งเฉพาะเมื่อเปลี่ยน (เปลี่ยนแล้วเริ่มนับชุดใหม่จากรายการนี้)
    const interval = Math.round(Number(rec.interval))
    if (rec.unit && (!interval || interval < 1 || interval > MAX_RECURRENCE_INTERVAL)) return toast(`รอบตรวจต้องเป็น 1–${MAX_RECURRENCE_INTERVAL}`, 'err')
    const recChanged = (rec.unit || null) !== (r.recurrence?.unit ?? null) || (!!rec.unit && interval !== r.recurrence?.interval)
    const recPatch = recChanged ? { recurrenceUnit: rec.unit || null, recurrenceInterval: rec.unit ? interval : null } : {}
    setSaving(true)
    try {
      await onSave({ ...draft, ...recPatch, service: draft.service.trim(), location, device: draft.device ? { model, sn } : undefined })
      setDraft(null)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="sec">
      <SectionHeader title="Request" editable={canEdit} editing={!!draft} saving={saving} onEdit={startEdit} onSave={save} onCancel={() => setDraft(null)} />
      <table className="kv">
        <tbody>
          {draft ? (
            <>
              <KvRow label="Date">
                {/* ช่างเปลี่ยนวันที่เองไม่ได้ — ใช้ More > ขอเลื่อนรอบ */}
                <input type="date" className="in" value={draft.date} disabled={!canApprove} title={canApprove ? undefined : 'ใช้เมนู More > ขอเลื่อนรอบ'} onChange={(e) => set({ date: e.target.value })} />
              </KvRow>
              {d.hasDetail && draft.device && (
                <KvRow label="Detail">
                  <div className="inline2">
                    <label>
                      Model :
                      <input className="in" placeholder="Model" value={draft.device.model} onChange={(e) => set({ device: { ...draft.device!, model: e.target.value } })} />
                    </label>
                    {errors.model && <div className="field-err">{errors.model}</div>}
                    <label>
                      S/N :
                      <input className="in" placeholder="S/N" value={draft.device.sn} onChange={(e) => set({ device: { ...draft.device!, sn: e.target.value } })} />
                    </label>
                    {errors.sn && <div className="field-err">{errors.sn}</div>}
                  </div>
                </KvRow>
              )}
              <KvRow label="Service">
                <input className="in" value={draft.service} onChange={(e) => set({ service: e.target.value })} />
              </KvRow>
              <KvRow label="Description" className="tall">
                <textarea className="in" rows={4} value={draft.description} onChange={(e) => set({ description: e.target.value })} />
              </KvRow>
              <KvRow label="Location">
                <input className="in" value={draft.location} onChange={(e) => set({ location: e.target.value })} />
                {errors.location && <div className="field-err">{errors.location}</div>}
              </KvRow>
              <KvRow label="Work Status">
                <select className="in" value={draft.status} onChange={(e) => set({ status: e.target.value as RecordStatus })}>
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </KvRow>
              <KvRow label="รอบตรวจ">
                <div className="inline2">
                  <label>
                    ทุก
                    <input
                      className="in mini"
                      type="number"
                      min={1}
                      max={MAX_RECURRENCE_INTERVAL}
                      disabled={!rec.unit}
                      value={rec.unit ? rec.interval : ''}
                      onChange={(e) => setRec({ ...rec, interval: e.target.value })}
                    />
                  </label>
                  <select className="in mini" value={rec.unit} onChange={(e) => setRec({ ...rec, unit: e.target.value as RecurrenceUnit | '' })}>
                    <option value="">ไม่มีรอบ</option>
                    {RECURRENCE_UNITS.map((u) => (
                      <option key={u.key} value={u.key}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>
              </KvRow>
              <KvRow label="ยืนยันงาน">
                <div className="inline2">
                  <label>
                    อัตโนมัติหลังส่งงาน
                    <input
                      className="in mini"
                      type="number"
                      min={0}
                      placeholder="ปิด"
                      value={auto.amount}
                      onChange={(e) => setAutoConfirm({ ...auto, amount: e.target.value })}
                    />
                  </label>
                  <select className="in mini" value={auto.unit} onChange={(e) => setAutoConfirm({ ...auto, unit: e.target.value })}>
                    {AUTO_CONFIRM_UNITS.map((u) => (
                      <option key={u.key} value={u.key}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>
              </KvRow>
            </>
          ) : (
            <>
              {d.hasDetail && (
                <KvRow label="Detail">
                  <div className="detail-line">
                    <span>Model : {d.model || '----'}</span>
                    <span>S/N : {d.sn || '----'}</span>
                  </div>
                </KvRow>
              )}
              <KvRow label="Service">{r.service}</KvRow>
              <KvRow label="Description" className="tall">
                <div className="pre">{r.description}</div>
              </KvRow>
              <KvRow label="Location">{r.location}</KvRow>
              <KvRow label="Work Status">
                <StatusBadge status={r.status} />
              </KvRow>
              <KvRow label="รอบตรวจ">
                {recurrenceLabel(r.recurrence)}
                {r.recurrence && r.seriesSeq != null && <span className="muted"> · รอบที่ {r.seriesSeq + 1}</span>}
                {r.plannedDate && r.plannedDate !== r.date && <div className="muted">เลื่อนจากวันที่ตามรอบ {fmtDate(r.plannedDate)}</div>}
                {r.pendingChange && (
                  <div className="pending-change">
                    <b>รออนุมัติ: {r.pendingChange.type === 'POSTPONE' ? `ขอเลื่อนเป็น ${fmtDate(r.pendingChange.toDate ?? '')}` : 'ขอข้ามรอบ'}</b>
                    <div>
                      เหตุผล: {r.pendingChange.reason} — โดย {r.pendingChange.requestedBy}
                    </div>
                    {canReviewSchedule && (
                      <div className="sec-actions">
                        <button type="button" className="btn small primary" onClick={() => review(true)}>
                          อนุมัติ
                        </button>
                        <button type="button" className="btn small" onClick={() => review(false)}>
                          ปฏิเสธ
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </KvRow>
              {!!r.workOrders?.length && (
                <KvRow label="Work Order">
                  <div className="chips">
                    {r.workOrders.map((w) => (
                      <Link key={w.id} className="chip" to={workOrderPath(w.id)}>
                        {w.code} · {woStatusToThai(w.status)}
                      </Link>
                    ))}
                  </div>
                </KvRow>
              )}
              <KvRow label="ยืนยันงาน">
                {autoConfirmLabel(r.autoConfirmHours)}
                {due && <div className="muted">จะยืนยันอัตโนมัติ {due}</div>}
                {r.status === 'เสร็จสิ้น' && r.confirmedBy && (
                  <div className="muted">ยืนยันโดย {r.confirmedBy === 'auto' ? 'ระบบ (อัตโนมัติ)' : r.confirmedBy}</div>
                )}
              </KvRow>
            </>
          )}
        </tbody>
      </table>
    </section>
  )
}
