# `frontend/src/components/detail/sections/RequestSection.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/sections/RequestSection.tsx`](../../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

ส่วน Request ในแผง: วันที่, Model / S/N (เฉพาะอุปกรณ์ที่มี Detail), บริการ, รายละเอียด, ตำแหน่ง, สถานะงาน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 21**

```tsx
import { STATUSES } from '../../../constants/status'
```

ดึงรายการสถานะ (ใช้เป็นตัวเลือก)

**บรรทัด 22**

```tsx
import type { Device } from '../../../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 23**

```tsx
import type { MaintenanceRecord, RecordStatus } from '../../../types/record'
```

ดึงนิยาม Request และสถานะงาน

**บรรทัด 24**

```tsx
import { toast } from '../../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 25**

```tsx
import StatusBadge from '../../ui/StatusBadge'
```

ดึงป้ายสถานะ

**บรรทัด 26**

```tsx
import KvRow from '../KvRow'
```

ดึงแถวตาราง

**บรรทัด 27**

```tsx
import SectionHeader from '../SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 29–32**

```tsx
export type RequestPatch = Pick<MaintenanceRecord, 'date' | 'service' | 'description' | 'location' | 'status'> & {
  /** Model / S/N เก็บที่อุปกรณ์ (เฉพาะอุปกรณ์ที่มีแถว Detail) */
  device?: Pick<Device, 'model' | 'sn'>
}
```

RequestPatch = ข้อมูลที่ส่งตอน Save: วันที่ บริการ รายละเอียด ตำแหน่ง สถานะ และ (ถ้ามี) Model/S/N ซึ่งเก็บที่อุปกรณ์ ไม่ใช่ที่ Request

**บรรทัด 34–39**

```tsx
type RequestSectionProps = {
  record: MaintenanceRecord
  device: Device
  canEdit: boolean
  onSave: (patch: RequestPatch) => Promise<void>
}
```

รับค่า record (Request), device (อุปกรณ์), canEdit (แก้ได้ไหม), onSave (ฟังก์ชันบันทึกของแผง)

**บรรทัด 41**

```tsx
/** ส่วน Request: Detail (Model / S/N), Service, Description, Location, Work Status */
```

คอมเมนต์

**บรรทัด 42**

```tsx
export default function RequestSection({ record: r, device: d, canEdit, onSave }: RequestSectionProps) {
```

ประกาศชิ้นส่วน RequestSection

**บรรทัด 43**

```tsx
  const [draft, setDraft] = useState<RequestPatch | null>(null)
```

ฉบับร่าง (null = ไม่ได้แก้อยู่)

**บรรทัด 44**

```tsx
  const [saving, setSaving] = useState(false)
```

กำลังบันทึกอยู่ไหม

**บรรทัด 45**

```tsx
  const set = (patch: Partial<RequestPatch>) => setDraft((p) => (p ? { ...p, ...patch } : p))
```

ฟังก์ชันย่อ set: แก้บางช่องในฉบับร่าง

**บรรทัด 47**

```tsx
  function startEdit() {
```

ฟังก์ชัน startEdit (กด Edit)

**บรรทัด 48–55**

```tsx
    setDraft({
      date: r.date,
      service: r.service,
      description: r.description,
      location: r.location,
      status: r.status,
      device: d.hasDetail ? { model: d.model, sn: d.sn } : undefined,
    })
```

สร้างฉบับร่างจากค่าจริง — ถ้าอุปกรณ์มี Detail คัดลอก Model และ S/N มาด้วย

**บรรทัด 56**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 58**

```tsx
  async function save() {
```

ฟังก์ชัน save (กด Save)

**บรรทัด 59**

```tsx
    if (!draft) return
```

ถ้าไม่มีฉบับร่าง ไม่ต้องทำ

**บรรทัด 60**

```tsx
    if (!draft.date) return toast('กรุณาระบุวันที่', 'err')
```

ถ้าไม่ได้ใส่วันที่ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 61**

```tsx
    setSaving(true)
```

ทำเครื่องหมายว่ากำลังบันทึก (ปุ่ม Save ถูกปิด)

**บรรทัด 62**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 63**

```tsx
      await onSave({ ...draft, service: draft.service.trim(), location: draft.location.trim() })
```

ส่งฉบับร่างให้แผงบันทึก (ตัดช่องว่างหัวท้ายของบริการและตำแหน่ง) แล้วรอผล

**บรรทัด 64**

```tsx
      setDraft(null)
```

สำเร็จ → ล้างฉบับร่าง กลับเป็นโหมดอ่าน

**บรรทัด 65–67**

```tsx
    } finally {
      setSaving(false)
    }
```

ไม่ว่าสำเร็จหรือพลาด เลิกทำเครื่องหมายกำลังบันทึก (ถ้าพลาด ฉบับร่างยังอยู่ แก้ต่อได้)

**บรรทัด 68**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 70**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 71**

```tsx
    <section className="sec">
```

กล่องส่วน

**บรรทัด 72**

```tsx
      <SectionHeader title="Request" editable={canEdit} editing={!!draft} saving={saving} onEdit={startEdit} onSave={save} onCancel={() => setDraft(null)} />
```

หัวส่วน "Request" พร้อมปุ่ม Edit/Save/Cancel (Cancel = ทิ้งฉบับร่าง)

**บรรทัด 73**

```tsx
      <table className="kv">
```

ตารางหัวข้อ:ค่า

**บรรทัด 74**

```tsx
        <tbody>
```

เนื้อตาราง

**บรรทัด 75–76**

```tsx
          {draft ? (
            <>
```

ถ้ากำลังแก้ แสดงช่องกรอก:

**บรรทัด 77–79**

```tsx
              <KvRow label="Date">
                <input type="date" className="in" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
              </KvRow>
```

วันที่ (ช่องเลือกวัน)

**บรรทัด 80–93**

```tsx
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
```

Detail (เฉพาะอุปกรณ์ที่มี): ช่อง Model และช่อง S/N

**บรรทัด 94–96**

```tsx
              <KvRow label="Service">
                <input className="in" value={draft.service} onChange={(e) => set({ service: e.target.value })} />
              </KvRow>
```

ช่องบริการ

**บรรทัด 97–99**

```tsx
              <KvRow label="Description" className="tall">
                <textarea className="in" rows={4} value={draft.description} onChange={(e) => set({ description: e.target.value })} />
              </KvRow>
```

ช่องรายละเอียด (กล่องข้อความหลายบรรทัด แถวสูง)

**บรรทัด 100–102**

```tsx
              <KvRow label="Location">
                <input className="in" value={draft.location} onChange={(e) => set({ location: e.target.value })} />
              </KvRow>
```

ช่องตำแหน่ง

**บรรทัด 103–111**

```tsx
              <KvRow label="Work Status">
                <select className="in" value={draft.status} onChange={(e) => set({ status: e.target.value as RecordStatus })}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </KvRow>
```

ช่องเลือกสถานะงาน — วนสร้างตัวเลือกจากรายการสถานะ (ภาษาไทย)

**บรรทัด 112**

```tsx
            </>
```

ปิดกลุ่มโหมดแก้

**บรรทัด 113–114**

```tsx
          ) : (
            <>
```

ไม่ได้แก้ แสดงค่าแบบอ่าน:

**บรรทัด 115–122**

```tsx
              {d.hasDetail && (
                <KvRow label="Detail">
                  <div className="detail-line">
                    <span>Model : {d.model || '----'}</span>
                    <span>S/N : {d.sn || '----'}</span>
                  </div>
                </KvRow>
              )}
```

Detail: Model และ S/N (ไม่มีค่าแสดง ----)

**บรรทัด 123**

```tsx
              <KvRow label="Service">{r.service}</KvRow>
```

บริการ

**บรรทัด 124–126**

```tsx
              <KvRow label="Description" className="tall">
                <div className="pre">{r.description}</div>
              </KvRow>
```

รายละเอียด (คงการขึ้นบรรทัดใหม่ไว้)

**บรรทัด 127**

```tsx
              <KvRow label="Location">{r.location}</KvRow>
```

ตำแหน่ง

**บรรทัด 128–130**

```tsx
              <KvRow label="Work Status">
                <StatusBadge status={r.status} />
              </KvRow>
```

สถานะงาน (ป้ายสี)

**บรรทัด 131–137**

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
