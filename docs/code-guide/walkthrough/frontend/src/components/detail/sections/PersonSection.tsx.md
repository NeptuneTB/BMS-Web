# `frontend/src/components/detail/sections/PersonSection.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/sections/PersonSection.tsx`](../../../../../../../../frontend/src/components/detail/sections/PersonSection.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

ส่วนผู้ลงนาม ใช้ 2 ครั้งในแผง: Service Person (ฝั่งช่าง) และ Customer (ฝั่งลูกค้า) — บริษัท ชื่อ ลายเซ็น วันที่

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 19**

```tsx
import type { SignatureBlock } from '../../../types/record'
```

ดึงนิยามผู้ลงนาม

**บรรทัด 20**

```tsx
import { fmtDate } from '../../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 21**

```tsx
import SignaturePad from '../../ui/SignaturePad'
```

ดึงช่องเซ็นชื่อ

**บรรทัด 22**

```tsx
import KvRow from '../KvRow'
```

ดึงแถวตาราง

**บรรทัด 23**

```tsx
import SectionHeader from '../SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 25**

```tsx
type PersonSectionProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 26**

```tsx
  title: string
```

title — ชื่อส่วน (Service Person / Customer)

**บรรทัด 27**

```tsx
  value: SignatureBlock
```

value — ข้อมูลผู้ลงนามที่บันทึกไว้

**บรรทัด 28**

```tsx
  canEdit: boolean
```

canEdit — แก้ได้ไหม

**บรรทัด 29–30**

```tsx
  /** ค่าเริ่มต้นตอนกด Edit ถ้าช่องยังว่าง (เช่น ช่างที่ล็อกอิน -> Service Person) */
  defaults?: Partial<Pick<SignatureBlock, 'company' | 'name'>>
```

defaults — ค่าเติมอัตโนมัติตอนกด Edit ถ้าช่องยังว่าง (เช่น ช่างที่ล็อกอินอยู่ เติมบริษัทและชื่อของตัวเอง)

**บรรทัด 31**

```tsx
  onSave: (v: SignatureBlock) => Promise<void>
```

onSave — ฟังก์ชันบันทึกของแผง

**บรรทัด 32**

```tsx
}
```

ปิดรายการ

**บรรทัด 34**

```tsx
/** ส่วน Service Person / Customer: Company, Name, Signature, Date */
```

คอมเมนต์

**บรรทัด 35**

```tsx
export default function PersonSection({ title, value: p, canEdit, defaults, onSave }: PersonSectionProps) {
```

ประกาศชิ้นส่วน PersonSection (ตั้งชื่อย่อ value เป็น p)

**บรรทัด 36**

```tsx
  const [draft, setDraft] = useState<SignatureBlock | null>(null)
```

ฉบับร่าง

**บรรทัด 37**

```tsx
  const [saving, setSaving] = useState(false)
```

กำลังบันทึกอยู่ไหม

**บรรทัด 38**

```tsx
  const set = (patch: Partial<SignatureBlock>) => setDraft((d) => (d ? { ...d, ...patch } : d))
```

ฟังก์ชันย่อ set: แก้บางช่องในฉบับร่าง

**บรรทัด 40–49**

```tsx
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
```

ฟังก์ชัน save: ส่งฉบับร่าง (ตัดช่องว่างหัวท้ายของบริษัทและชื่อ) ให้แผงบันทึก สำเร็จแล้วล้างฉบับร่าง

**บรรทัด 51**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 52**

```tsx
    <section className="sec">
```

กล่องส่วน

**บรรทัด 53–61**

```tsx
      <SectionHeader
        title={title}
        editable={canEdit}
        editing={!!draft}
        saving={saving}
        onEdit={() => setDraft({ ...p, company: p.company || defaults?.company || '', name: p.name || defaults?.name || '' })}
        onSave={save}
        onCancel={() => setDraft(null)}
      />
```

หัวส่วน — กด Edit แล้วสร้างฉบับร่างจากค่าจริง ถ้าบริษัทหรือชื่อยังว่าง เติมจาก defaults

**บรรทัด 62**

```tsx
      <table className="kv">
```

ตาราง

**บรรทัด 63**

```tsx
        <tbody>
```

เนื้อตาราง

**บรรทัด 64–65**

```tsx
          {draft ? (
            <>
```

ถ้ากำลังแก้ แสดงช่องกรอก:

**บรรทัด 66–68**

```tsx
              <KvRow label="Company">
                <input className="in" value={draft.company} onChange={(e) => set({ company: e.target.value })} />
              </KvRow>
```

ช่องบริษัท

**บรรทัด 69–71**

```tsx
              <KvRow label="Name">
                <input className="in" value={draft.name} onChange={(e) => set({ name: e.target.value })} />
              </KvRow>
```

ช่องชื่อ

**บรรทัด 72–74**

```tsx
              <KvRow label="Signature" className="sigrow">
                <SignaturePad value={draft.signature} onChange={(signature) => set({ signature })} />
              </KvRow>
```

ช่องเซ็นชื่อ (เซ็นเสร็จแล้วเก็บรูปลงฉบับร่าง)

**บรรทัด 75–77**

```tsx
              <KvRow label="Date">
                <input type="date" className="in" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
              </KvRow>
```

ช่องเลือกวันที่

**บรรทัด 78**

```tsx
            </>
```

ปิดกลุ่มโหมดแก้

**บรรทัด 79–80**

```tsx
          ) : (
            <>
```

ไม่ได้แก้ แสดงค่าแบบอ่าน:

**บรรทัด 81**

```tsx
              <KvRow label="Company">{p.company}</KvRow>
```

บริษัท

**บรรทัด 82**

```tsx
              <KvRow label="Name">{p.name}</KvRow>
```

ชื่อ

**บรรทัด 83–85**

```tsx
              <KvRow label="Signature" className="sigrow">
                {p.signature && <img className="sig-img" src={p.signature} alt="signature" />}
              </KvRow>
```

รูปลายเซ็น (ถ้ามี)

**บรรทัด 86**

```tsx
              <KvRow label="Date">{fmtDate(p.date)}</KvRow>
```

วันที่ (รูปแบบ วว-ดด-ปปปป)

**บรรทัด 87–93**

```tsx
            </>
          )}
        </tbody>
      </table>
    </section>
  )
}
```

ปิดกลุ่ม ปิดเงื่อนไข ปิดเนื้อตาราง ปิดตาราง ปิดกล่องส่วน ปิดการส่งคืน และปิดชิ้นส่วน
