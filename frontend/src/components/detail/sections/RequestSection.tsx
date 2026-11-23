/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ส่วน Request ในแผง: Model / S/N บริการ รายละเอียด ตำแหน่ง และสถานะงาน (ดูและแก้ไขได้)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/detail/KvRow.tsx
 *   - components/detail/SectionHeader.tsx
 *   - components/ui/StatusBadge.tsx
 *   - constants/status.ts
 *   - hooks/useToast.ts
 *   - types/device.ts
 *   - types/record.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { STATUSES } from '../../../constants/status'
import type { Device } from '../../../types/device'
import type { MaintenanceRecord, RecordStatus } from '../../../types/record'
import { toast } from '../../../hooks/useToast'
import StatusBadge from '../../ui/StatusBadge'
import KvRow from '../KvRow'
import SectionHeader from '../SectionHeader'

export type RequestPatch = Pick<MaintenanceRecord, 'date' | 'service' | 'description' | 'location' | 'status'> & {
  /** Model / S/N เก็บที่อุปกรณ์ (เฉพาะอุปกรณ์ที่มีแถว Detail) */
  device?: Pick<Device, 'model' | 'sn'>
}

type RequestSectionProps = {
  record: MaintenanceRecord
  device: Device
  canEdit: boolean
  onSave: (patch: RequestPatch) => Promise<void>
}

/** ส่วน Request: Detail (Model / S/N), Service, Description, Location, Work Status */
export default function RequestSection({ record: r, device: d, canEdit, onSave }: RequestSectionProps) {
  const [draft, setDraft] = useState<RequestPatch | null>(null)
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
    })
  }

  async function save() {
    if (!draft) return
    if (!draft.date) return toast('กรุณาระบุวันที่', 'err')
    setSaving(true)
    try {
      await onSave({ ...draft, service: draft.service.trim(), location: draft.location.trim() })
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
                    <label>
                      S/N :
                      <input className="in" placeholder="S/N" value={draft.device.sn} onChange={(e) => set({ device: { ...draft.device!, sn: e.target.value } })} />
                    </label>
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
              </KvRow>
              <KvRow label="Work Status">
                <select className="in" value={draft.status} onChange={(e) => set({ status: e.target.value as RecordStatus })}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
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
            </>
          )}
        </tbody>
      </table>
    </section>
  )
}
