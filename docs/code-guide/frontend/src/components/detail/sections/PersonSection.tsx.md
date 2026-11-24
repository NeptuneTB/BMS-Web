# `frontend/src/components/detail/sections/PersonSection.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/PersonSection.tsx`](../../../../../../../frontend/src/components/detail/sections/PersonSection.tsx)

## ไฟล์นี้ทำอะไร

ส่วนผู้ลงนาม ใช้ 2 ครั้งในแผง: Service Person (ฝั่งช่าง) และ Customer (ฝั่งลูกค้า) — บริษัท ชื่อ ลายเซ็น วันที่

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/detail/KvRow.tsx`](../KvRow.tsx.md)
- [`frontend/src/components/detail/SectionHeader.tsx`](../SectionHeader.tsx.md)
- [`frontend/src/components/ui/SignaturePad.tsx`](../../ui/SignaturePad.tsx.md)
- [`frontend/src/types/record.ts`](../../../types/record.ts.md)
- [`frontend/src/utils/date.ts`](../../../utils/date.ts.md)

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
import type { SignatureBlock } from '../../../types/record'
```

ดึงนิยามผู้ลงนาม

**บรรทัด 3**

```tsx
import { fmtDate } from '../../../utils/date'
```

ดึงตัวจัดรูปแบบวันที่

**บรรทัด 4**

```tsx
import SignaturePad from '../../ui/SignaturePad'
```

ดึงช่องเซ็นชื่อ

**บรรทัด 5**

```tsx
import KvRow from '../KvRow'
```

ดึงแถวตาราง

**บรรทัด 6**

```tsx
import SectionHeader from '../SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 8**

```tsx
type PersonSectionProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 9**

```tsx
  title: string
```

title — ชื่อส่วน (Service Person / Customer)

**บรรทัด 10**

```tsx
  value: SignatureBlock
```

value — ข้อมูลผู้ลงนามที่บันทึกไว้

**บรรทัด 11**

```tsx
  canEdit: boolean
```

canEdit — แก้ได้ไหม

**บรรทัด 12–13**

```tsx
  /** ค่าเริ่มต้นตอนกด Edit ถ้าช่องยังว่าง (เช่น ช่างที่ล็อกอิน -> Service Person) */
  defaults?: Partial<Pick<SignatureBlock, 'company' | 'name'>>
```

defaults — ค่าเติมอัตโนมัติตอนกด Edit ถ้าช่องยังว่าง (เช่น ช่างที่ล็อกอินอยู่ เติมบริษัทและชื่อของตัวเอง)

**บรรทัด 14**

```tsx
  onSave: (v: SignatureBlock) => Promise<void>
```

onSave — ฟังก์ชันบันทึกของแผง

**บรรทัด 15**

```tsx
}
```

ปิดรายการ

**บรรทัด 17**

```tsx
/** ส่วน Service Person / Customer: Company, Name, Signature, Date */
```

คอมเมนต์

**บรรทัด 18**

```tsx
export default function PersonSection({ title, value: p, canEdit, defaults, onSave }: PersonSectionProps) {
```

ประกาศชิ้นส่วน PersonSection (ตั้งชื่อย่อ value เป็น p)

**บรรทัด 19**

```tsx
  const [draft, setDraft] = useState<SignatureBlock | null>(null)
```

ฉบับร่าง

**บรรทัด 20**

```tsx
  const [saving, setSaving] = useState(false)
```

กำลังบันทึกอยู่ไหม

**บรรทัด 21**

```tsx
  const set = (patch: Partial<SignatureBlock>) => setDraft((d) => (d ? { ...d, ...patch } : d))
```

ฟังก์ชันย่อ set: แก้บางช่องในฉบับร่าง

**บรรทัด 23–32**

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

**บรรทัด 34**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 35**

```tsx
    <section className="sec">
```

กล่องส่วน

**บรรทัด 36–44**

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

**บรรทัด 45**

```tsx
      <table className="kv">
```

ตาราง

**บรรทัด 46**

```tsx
        <tbody>
```

เนื้อตาราง

**บรรทัด 47–48**

```tsx
          {draft ? (
            <>
```

ถ้ากำลังแก้ แสดงช่องกรอก:

**บรรทัด 49–51**

```tsx
              <KvRow label="Company">
                <input className="in" value={draft.company} onChange={(e) => set({ company: e.target.value })} />
              </KvRow>
```

ช่องบริษัท

**บรรทัด 52–54**

```tsx
              <KvRow label="Name">
                <input className="in" value={draft.name} onChange={(e) => set({ name: e.target.value })} />
              </KvRow>
```

ช่องชื่อ

**บรรทัด 55–57**

```tsx
              <KvRow label="Signature" className="sigrow">
                <SignaturePad value={draft.signature} onChange={(signature) => set({ signature })} />
              </KvRow>
```

ช่องเซ็นชื่อ (เซ็นเสร็จแล้วเก็บรูปลงฉบับร่าง)

**บรรทัด 58–60**

```tsx
              <KvRow label="Date">
                <input type="date" className="in" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
              </KvRow>
```

ช่องเลือกวันที่

**บรรทัด 61**

```tsx
            </>
```

ปิดกลุ่มโหมดแก้

**บรรทัด 62–63**

```tsx
          ) : (
            <>
```

ไม่ได้แก้ แสดงค่าแบบอ่าน:

**บรรทัด 64**

```tsx
              <KvRow label="Company">{p.company}</KvRow>
```

บริษัท

**บรรทัด 65**

```tsx
              <KvRow label="Name">{p.name}</KvRow>
```

ชื่อ

**บรรทัด 66–68**

```tsx
              <KvRow label="Signature" className="sigrow">
                {p.signature && <img className="sig-img" src={p.signature} alt="signature" />}
              </KvRow>
```

รูปลายเซ็น (ถ้ามี)

**บรรทัด 69**

```tsx
              <KvRow label="Date">{fmtDate(p.date)}</KvRow>
```

วันที่ (รูปแบบ วว-ดด-ปปปป)

**บรรทัด 70–76**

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
