/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ส่วนแบบฟอร์มตรวจไฟฟ้าในแผง (หม้อแปลง / แผงแรงต่ำ / แรงสูง) ติ๊ก ปกติ / ต้องปรับปรุง
 *   และกรอกค่าที่วัดได้
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/detail/SectionHeader.tsx
 *   - types/device.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import type { InspectionField, InspectionValue } from '../../../types/device'
import SectionHeader from '../SectionHeader'

type InspectionValues = Record<string, InspectionValue>

type InspectionSectionProps = {
  form: InspectionField[]
  value: InspectionValues
  canEdit: boolean
  onSave: (v: InspectionValues) => Promise<void>
}

/** ส่วน Inspection Details (ฟอร์มไฟฟ้า trafo / mdb / hv) */
export default function InspectionSection({ form, value, canEdit, onSave }: InspectionSectionProps) {
  const [draft, setDraft] = useState<InspectionValues | null>(null)
  const [saving, setSaving] = useState(false)
  const ed = !!draft
  const data = draft ?? value ?? {}
  const v = (k: string) => data[k] ?? {}
  const set = (k: string, patch: Partial<InspectionValue>) => setDraft((d) => (d ? { ...d, [k]: { ...d[k], ...patch } } : d))

  /** ช่องติ๊ก ปกติ / ต้องปรับปรุง (เลือกได้ทีละอัน) */
  const pair = (k: string) => {
    const status = v(k).status ?? ''
    const chk = (val: 'ปกติ' | 'ต้องปรับปรุง', text: string) => (
      <label className="chk">
        <input type="checkbox" checked={status === val} disabled={!ed} onChange={(e) => set(k, { status: e.target.checked ? val : '' })} />
        {text}
      </label>
    )
    return (
      <div className="pair">
        {chk('ปกติ', 'ปกติ')}
        {chk('ต้องปรับปรุง', 'ต้องปรับปรุง')}
      </div>
    )
  }

  const toggleOpt = (k: string, o: string, on: boolean) => {
    const cur = v(k).checked ?? []
    set(k, { checked: on ? [...cur, o] : cur.filter((x) => x !== o) })
  }

  async function save() {
    if (!draft) return
    setSaving(true)
    try {
      await onSave(draft)
      setDraft(null)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="sec">
      <SectionHeader
        title="Inspection Details"
        editable={canEdit}
        editing={ed}
        saving={saving}
        onEdit={() => setDraft(structuredClone(value ?? {}))}
        onSave={save}
        onCancel={() => setDraft(null)}
      />
      <table className="kv insp-table">
        <tbody>
          {form.map((row) => {
            const lvl = row.level ?? 0
            const val = v(row.k)
            const prefix = lvl === 1 ? '• ' : lvl === 2 ? '- ' : ''
            return (
              <tr key={row.k} className={`insp lvl${lvl}${row.kind === 'header' ? ' hdr' : ''}`}>
                <th className="k">
                  <div className="k-flex">
                    {row.kind === 'ohm' ? (
                      <>
                        <span>{row.label}</span>
                        <span className="ohm">
                          <input className="in mini" inputMode="decimal" value={val.text ?? ''} disabled={!ed} onChange={(e) => set(row.k, { text: e.target.value })} />Ω
                        </span>
                      </>
                    ) : (
                      <span>{prefix + row.label}</span>
                    )}
                    {row.installed && (
                      <>
                        {row.otherText && (
                          <input className="in mini" value={val.otherText ?? ''} disabled={!ed} onChange={(e) => set(row.k, { otherText: e.target.value })} />
                        )}
                        <input
                          type="checkbox"
                          className="inst"
                          aria-label="มีอุปกรณ์"
                          checked={!!val.installed}
                          disabled={!ed}
                          onChange={(e) => set(row.k, { installed: e.target.checked })}
                        />
                      </>
                    )}
                  </div>
                </th>
                <td className="vals">
                  {(row.kind === 'status' || row.kind === 'ohm') && pair(row.k)}
                  {row.kind === 'text' && (
                    <input className="in" value={val.text ?? ''} disabled={!ed} placeholder={ed ? row.label : ''} onChange={(e) => set(row.k, { text: e.target.value })} />
                  )}
                  {row.kind === 'options' && (
                    <div className={`opts cols${row.cols ?? 0}`}>
                      {row.opts?.map((o) => (
                        <label key={o} className="chk">
                          <input type="checkbox" checked={(val.checked ?? []).includes(o)} disabled={!ed} onChange={(e) => toggleOpt(row.k, o, e.target.checked)} />
                          {o}
                        </label>
                      ))}
                      {row.other && (
                        <label className="chk">
                          <input
                            type="checkbox"
                            checked={(val.checked ?? []).includes('__other')}
                            disabled={!ed}
                            onChange={(e) => toggleOpt(row.k, '__other', e.target.checked)}
                          />
                          อื่นๆ{' '}
                          <input className="in mini" value={val.otherText ?? ''} disabled={!ed} onChange={(e) => set(row.k, { otherText: e.target.value })} />
                        </label>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
