/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ส่วนผู้ลงนาม (Service Person / Customer): บริษัท ชื่อ ลายเซ็น วันที่
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/detail/KvRow.tsx
 *   - components/detail/SectionHeader.tsx
 *   - components/ui/SignaturePad.tsx
 *   - types/record.ts
 *   - utils/date.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import type { SignatureBlock } from '../../../types/record'
import { fmtDate } from '../../../utils/date'
import SignaturePad from '../../ui/SignaturePad'
import KvRow from '../KvRow'
import SectionHeader from '../SectionHeader'

type PersonSectionProps = {
  title: string
  value: SignatureBlock
  canEdit: boolean
  /** ค่าเริ่มต้นตอนกด Edit ถ้าช่องยังว่าง (เช่น ช่างที่ล็อกอิน -> Service Person) */
  defaults?: Partial<Pick<SignatureBlock, 'company' | 'name'>>
  onSave: (v: SignatureBlock) => Promise<void>
}

/** ส่วน Service Person / Customer: Company, Name, Signature, Date */
export default function PersonSection({ title, value: p, canEdit, defaults, onSave }: PersonSectionProps) {
  const [draft, setDraft] = useState<SignatureBlock | null>(null)
  const [saving, setSaving] = useState(false)
  const set = (patch: Partial<SignatureBlock>) => setDraft((d) => (d ? { ...d, ...patch } : d))

  async function save() {
    if (!draft) return
    setSaving(true)
    try {
      await onSave({ ...draft, company: draft.company.trim(), name: draft.name.trim() })
      setDraft(null)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="sec">
      <SectionHeader
        title={title}
        editable={canEdit}
        editing={!!draft}
        saving={saving}
        onEdit={() => setDraft({ ...p, company: p.company || defaults?.company || '', name: p.name || defaults?.name || '' })}
        onSave={save}
        onCancel={() => setDraft(null)}
      />
      <table className="kv">
        <tbody>
          {draft ? (
            <>
              <KvRow label="Company">
                <input className="in" value={draft.company} onChange={(e) => set({ company: e.target.value })} />
              </KvRow>
              <KvRow label="Name">
                <input className="in" value={draft.name} onChange={(e) => set({ name: e.target.value })} />
              </KvRow>
              <KvRow label="Signature" className="sigrow">
                <SignaturePad value={draft.signature} onChange={(signature) => set({ signature })} />
              </KvRow>
              <KvRow label="Date">
                <input type="date" className="in" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
              </KvRow>
            </>
          ) : (
            <>
              <KvRow label="Company">{p.company}</KvRow>
              <KvRow label="Name">{p.name}</KvRow>
              <KvRow label="Signature" className="sigrow">
                {p.signature && <img className="sig-img" src={p.signature} alt="signature" />}
              </KvRow>
              <KvRow label="Date">{fmtDate(p.date)}</KvRow>
            </>
          )}
        </tbody>
      </table>
    </section>
  )
}
