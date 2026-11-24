# `frontend/src/components/detail/sections/InspectionSection.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/InspectionSection.tsx`](../../../../../../../frontend/src/components/detail/sections/InspectionSection.tsx)

## ไฟล์นี้ทำอะไร

ส่วน Inspection Details — แบบฟอร์มตรวจไฟฟ้า (หม้อแปลง / แผงแรงต่ำ / แรงสูง) วาดตามรายการหัวข้อที่โหลดมา
แต่ละหัวข้อมีชนิดต่างกัน: ติ๊ก ปกติ/ต้องปรับปรุง, ค่าโอห์ม, ช่องพิมพ์, ตัวเลือกหลายข้อ, หรือแค่หัวข้อใหญ่

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/detail/SectionHeader.tsx`](../SectionHeader.tsx.md)
- [`frontend/src/types/device.ts`](../../../types/device.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../DetailPanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import type { InspectionField, InspectionValue } from '../../../types/device'
```

ดึงนิยามหัวข้อในแบบฟอร์ม และค่าที่กรอก

**บรรทัด 3**

```tsx
import SectionHeader from '../SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 5**

```tsx
type InspectionValues = Record<string, InspectionValue>
```

InspectionValues = ค่าที่กรอกทั้งหมด จับคู่ รหัสหัวข้อ → ค่า

**บรรทัด 7–12**

```tsx
type InspectionSectionProps = {
  form: InspectionField[]
  value: InspectionValues
  canEdit: boolean
  onSave: (v: InspectionValues) => Promise<void>
}
```

รับค่า form (รายการหัวข้อ), value (ค่าที่บันทึกไว้), canEdit, onSave

**บรรทัด 14**

```tsx
/** ส่วน Inspection Details (ฟอร์มไฟฟ้า trafo / mdb / hv) */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function InspectionSection({ form, value, canEdit, onSave }: InspectionSectionProps) {
```

ประกาศชิ้นส่วน InspectionSection

**บรรทัด 16**

```tsx
  const [draft, setDraft] = useState<InspectionValues | null>(null)
```

ฉบับร่าง (null = ไม่ได้แก้อยู่)

**บรรทัด 17**

```tsx
  const [saving, setSaving] = useState(false)
```

กำลังบันทึกอยู่ไหม

**บรรทัด 18**

```tsx
  const ed = !!draft
```

ed = กำลังแก้อยู่ไหม (มีฉบับร่าง)

**บรรทัด 19**

```tsx
  const data = draft ?? value ?? {}
```

data = ค่าที่จะแสดง: ฉบับร่างถ้ากำลังแก้ ไม่งั้นค่าที่บันทึกไว้ (ไม่มีเลยใช้ค่าว่าง)

**บรรทัด 20**

```tsx
  const v = (k: string) => data[k] ?? {}
```

ฟังก์ชันย่อ v: ค่าของหัวข้อตามรหัส (ไม่มีใช้ค่าว่าง)

**บรรทัด 21**

```tsx
  const set = (k: string, patch: Partial<InspectionValue>) => setDraft((d) => (d ? { ...d, [k]: { ...d[k], ...patch } } : d))
```

ฟังก์ชันย่อ set: แก้ค่าของหัวข้อหนึ่งในฉบับร่าง (เฉพาะช่องที่ส่งมา ช่องอื่นคงเดิม)

**บรรทัด 23**

```tsx
  /** ช่องติ๊ก ปกติ / ต้องปรับปรุง (เลือกได้ทีละอัน) */
```

คอมเมนต์

**บรรทัด 24**

```tsx
  const pair = (k: string) => {
```

ฟังก์ชัน pair: สร้างช่องติ๊กคู่ "ปกติ" / "ต้องปรับปรุง" ของหัวข้อหนึ่ง

**บรรทัด 25**

```tsx
    const status = v(k).status ?? ''
```

ค่าปัจจุบันของหัวข้อนี้

**บรรทัด 26–31**

```tsx
    const chk = (val: 'ปกติ' | 'ต้องปรับปรุง', text: string) => (
      <label className="chk">
        <input type="checkbox" checked={status === val} disabled={!ed} onChange={(e) => set(k, { status: e.target.checked ? val : '' })} />
        {text}
      </label>
    )
```

ฟังก์ชันย่อ chk: สร้างช่องติ๊ก 1 ช่อง — ติ๊กอยู่ถ้าค่าตรงกัน, ปิดไว้ถ้าไม่ได้แก้,
ติ๊กแล้วตั้งค่าเป็นตัวเลือกนี้ / เอาติ๊กออกแล้วล้างค่า (จึงเลือกได้ทีละอันเท่านั้น)

**บรรทัด 32–37**

```tsx
    return (
      <div className="pair">
        {chk('ปกติ', 'ปกติ')}
        {chk('ต้องปรับปรุง', 'ต้องปรับปรุง')}
      </div>
    )
```

วาดสองช่องเคียงกัน: ปกติ และ ต้องปรับปรุง

**บรรทัด 38**

```tsx
  }
```

ปิดฟังก์ชัน pair

**บรรทัด 40**

```tsx
  const toggleOpt = (k: string, o: string, on: boolean) => {
```

ฟังก์ชัน toggleOpt: ติ๊ก/ไม่ติ๊กตัวเลือกหนึ่งในหัวข้อที่เลือกได้หลายข้อ

**บรรทัด 41**

```tsx
    const cur = v(k).checked ?? []
```

รายการที่ติ๊กไว้ตอนนี้

**บรรทัด 42**

```tsx
    set(k, { checked: on ? [...cur, o] : cur.filter((x) => x !== o) })
```

ถ้าติ๊ก เพิ่มตัวเลือกนี้ / ถ้าเอาออก กรองตัวเลือกนี้ทิ้ง

**บรรทัด 43**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 45–54**

```tsx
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
```

ฟังก์ชัน save: เหมือนส่วน Request — ส่งฉบับร่างให้แผงบันทึก สำเร็จแล้วล้างฉบับร่าง และเลิกทำเครื่องหมายกำลังบันทึกเสมอ

**บรรทัด 56**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 57**

```tsx
    <section className="sec">
```

กล่องส่วน

**บรรทัด 58–66**

```tsx
      <SectionHeader
        title="Inspection Details"
        editable={canEdit}
        editing={ed}
        saving={saving}
        onEdit={() => setDraft(structuredClone(value ?? {}))}
        onSave={save}
        onCancel={() => setDraft(null)}
      />
```

หัวส่วน "Inspection Details" — กด Edit แล้วคัดลอกค่าทั้งหมดแบบลึก (structuredClone) มาเป็นฉบับร่าง เพื่อไม่ให้การแก้กระทบค่าจริง

**บรรทัด 67**

```tsx
      <table className="kv insp-table">
```

ตารางแบบฟอร์ม

**บรรทัด 68**

```tsx
        <tbody>
```

เนื้อตาราง

**บรรทัด 69**

```tsx
          {form.map((row) => {
```

วนทุกหัวข้อในแบบฟอร์ม

**บรรทัด 70**

```tsx
            const lvl = row.level ?? 0
```

ระดับย่อหน้า (ไม่มีถือว่า 0)

**บรรทัด 71**

```tsx
            const val = v(row.k)
```

ค่าของหัวข้อนี้

**บรรทัด 72**

```tsx
            const prefix = lvl === 1 ? '• ' : lvl === 2 ? '- ' : ''
```

เครื่องหมายนำหน้า: ระดับ 1 ใช้ "•", ระดับ 2 ใช้ "-", ระดับ 0 ไม่มี

**บรรทัด 73**

```tsx
            return (
```

เริ่มส่งคืนแถว

**บรรทัด 74**

```tsx
              <tr key={row.k} className={`insp lvl${lvl}${row.kind === 'header' ? ' hdr' : ''}`}>
```

แถว — สไตล์ตามระดับย่อหน้า และเพิ่ม hdr ถ้าเป็นหัวข้อใหญ่

**บรรทัด 75–76**

```tsx
                <th className="k">
                  <div className="k-flex">
```

ช่องซ้าย (ชื่อหัวข้อ)

**บรรทัด 77–83**

```tsx
                    {row.kind === 'ohm' ? (
                      <>
                        <span>{row.label}</span>
                        <span className="ohm">
                          <input className="in mini" inputMode="decimal" value={val.text ?? ''} disabled={!ed} onChange={(e) => set(row.k, { text: e.target.value })} />Ω
                        </span>
                      </>
```

ถ้าเป็นหัวข้อค่าโอห์ม: ชื่อหัวข้อ + ช่องกรอกตัวเลขเล็ก ๆ ตามด้วยหน่วย Ω (มือถือจะเปิดแป้นตัวเลข)

**บรรทัด 84–86**

```tsx
                    ) : (
                      <span>{prefix + row.label}</span>
                    )}
```

ไม่งั้น: แค่ชื่อหัวข้อพร้อมเครื่องหมายนำหน้า

**บรรทัด 87–101**

```tsx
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
```

ถ้าหัวข้อมีช่อง "มีอุปกรณ์": (89-91) ถ้ามีช่องพิมพ์ท้ายชื่อด้วย แสดงช่องพิมพ์ / (92-99) ช่องติ๊ก "มีอุปกรณ์"

**บรรทัด 102–103**

```tsx
                  </div>
                </th>
```

ปิดช่องซ้าย

**บรรทัด 104**

```tsx
                <td className="vals">
```

ช่องขวา (ค่า)

**บรรทัด 105**

```tsx
                  {(row.kind === 'status' || row.kind === 'ohm') && pair(row.k)}
```

ถ้าเป็นชนิดติ๊กสถานะหรือค่าโอห์ม แสดงช่องติ๊กคู่ ปกติ/ต้องปรับปรุง

**บรรทัด 106–108**

```tsx
                  {row.kind === 'text' && (
                    <input className="in" value={val.text ?? ''} disabled={!ed} placeholder={ed ? row.label : ''} onChange={(e) => set(row.k, { text: e.target.value })} />
                  )}
```

ถ้าเป็นชนิดข้อความ แสดงช่องพิมพ์ (ตอนแก้มีข้อความจาง ๆ เป็นชื่อหัวข้อ)

**บรรทัด 109**

```tsx
                  {row.kind === 'options' && (
```

ถ้าเป็นชนิดตัวเลือก...

**บรรทัด 110**

```tsx
                    <div className={`opts cols${row.cols ?? 0}`}>
```

กล่องตัวเลือก (จัดเป็น 2 คอลัมน์ถ้ากำหนด)

**บรรทัด 111–116**

```tsx
                      {row.opts?.map((o) => (
                        <label key={o} className="chk">
                          <input type="checkbox" checked={(val.checked ?? []).includes(o)} disabled={!ed} onChange={(e) => toggleOpt(row.k, o, e.target.checked)} />
                          {o}
                        </label>
                      ))}
```

วนทุกตัวเลือก สร้างช่องติ๊กพร้อมชื่อ

**บรรทัด 117–128**

```tsx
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
```

ถ้ามีตัวเลือก "อื่นๆ": ช่องติ๊ก (เก็บเป็นรหัสพิเศษ __other) + คำว่า อื่นๆ + ช่องพิมพ์ระบุ

**บรรทัด 129–130**

```tsx
                    </div>
                  )}
```

ปิดกล่องตัวเลือก

**บรรทัด 131–134**

```tsx
                </td>
              </tr>
            )
          })}
```

ปิดช่องขวา ปิดแถว และปิดการวน

**บรรทัด 135–139**

```tsx
        </tbody>
      </table>
    </section>
  )
}
```

ปิดเนื้อตาราง ปิดตาราง ปิดกล่องส่วน ปิดการส่งคืน และปิดชิ้นส่วน
