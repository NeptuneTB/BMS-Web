import { useState } from 'react'
import { ADMIN_ONLY_STATUSES, AUTO_CONFIRM_UNITS, autoConfirmLabel, STATUSES } from '../../../constants/status'
import type { Device } from '../../../types/device'
import type { MaintenanceRecord, RecordStatus } from '../../../types/record'
import { toast } from '../../../hooks/useToast'
import { equipmentDetailSchema } from '../../../schemas/equipment.schema'
import { fmtDate, pad2, ymd } from '../../../utils/date'
import StatusBadge from '../../ui/StatusBadge'
import KvRow from '../KvRow'
import SectionHeader from '../SectionHeader'

export type RequestPatch = Pick<MaintenanceRecord, 'date' | 'service' | 'description' | 'location' | 'status' | 'autoConfirmHours'> & {
  /** Model / S/N เก็บที่อุปกรณ์ (เฉพาะอุปกรณ์ที่มีแถว Detail) */
  device?: Pick<Device, 'model' | 'sn'>
}

type RequestSectionProps = {
  record: MaintenanceRecord
  device: Device
  canEdit: boolean
  /** Admin / Super Admin — ตั้งสถานะ เสร็จสิ้น ได้ */
  canApprove: boolean
  onSave: (patch: RequestPatch) => Promise<void>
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
export default function RequestSection({ record: r, device: d, canEdit, canApprove, onSave }: RequestSectionProps) {
  const [draft, setDraft] = useState<RequestPatch | null>(null)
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
    setSaving(true)
    try {
      await onSave({ ...draft, service: draft.service.trim(), location, device: draft.device ? { model, sn } : undefined })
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
                <input type="date" className="in" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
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
