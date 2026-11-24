# `frontend/src/components/detail/sections/RequestSection.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/RequestSection.tsx`](../../../../../../../frontend/src/components/detail/sections/RequestSection.tsx)

## ไฟล์นี้ทำอะไร

ส่วน Request ในแผง: วันที่, Model / S/N (เฉพาะอุปกรณ์ที่มี Detail), บริการ, รายละเอียด, ตำแหน่ง, สถานะงาน และการยืนยันงาน (ยืนยันอัตโนมัติ / ผู้ยืนยัน)
ตอนกด Save ตรวจ Model / S/N / ตำแหน่ง ด้วย schemas/equipment.schema.ts และช่างเลือกสถานะ เสร็จสิ้น เองไม่ได้

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/detail/KvRow.tsx`](../KvRow.tsx.md)
- [`frontend/src/components/detail/SectionHeader.tsx`](../SectionHeader.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../../ui/StatusBadge.tsx.md)
- [`frontend/src/constants/status.ts`](../../../constants/status.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../../hooks/useToast.ts.md)
- [`frontend/src/schemas/equipment.schema.ts`](../../../schemas/equipment.schema.ts.md)
- [`frontend/src/types/device.ts`](../../../types/device.ts.md)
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
import { ADMIN_ONLY_STATUSES, AUTO_CONFIRM_UNITS, autoConfirmLabel, STATUSES } from '../../../constants/status'
```

ดึงรายการสถานะ, สถานะที่เฉพาะ Admin ตั้งได้, หน่วยเวลายืนยันอัตโนมัติ และตัวสร้างข้อความยืนยันอัตโนมัติ

**บรรทัด 3**

```tsx
import type { Device } from '../../../types/device'
```

ดึงนิยามอุปกรณ์

**บรรทัด 4**

```tsx
import type { MaintenanceRecord, RecordStatus } from '../../../types/record'
```

ดึงนิยาม Request และสถานะงาน

**บรรทัด 5**

```tsx
import { toast } from '../../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 6**

```tsx
import { equipmentDetailSchema } from '../../../schemas/equipment.schema'
```

ดึงกฎตรวจ Model / S/N / ตำแหน่ง

**บรรทัด 7**

```tsx
import { fmtDate, pad2, ymd } from '../../../utils/date'
```

ดึงตัวช่วยวันที่ (จัดรูปแบบวันที่, เติม 0, แปลงเป็น ปี-เดือน-วัน)

**บรรทัด 8**

```tsx
import StatusBadge from '../../ui/StatusBadge'
```

ดึงป้ายสถานะ

**บรรทัด 9**

```tsx
import KvRow from '../KvRow'
```

ดึงแถวตาราง

**บรรทัด 10**

```tsx
import SectionHeader from '../SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 12–15**

```tsx
export type RequestPatch = Pick<MaintenanceRecord, 'date' | 'service' | 'description' | 'location' | 'status' | 'autoConfirmHours'> & {
  /** Model / S/N เก็บที่อุปกรณ์ (เฉพาะอุปกรณ์ที่มีแถว Detail) */
  device?: Pick<Device, 'model' | 'sn'>
}
```

RequestPatch = ข้อมูลที่ส่งตอน Save: วันที่ บริการ รายละเอียด ตำแหน่ง สถานะ เวลายืนยันอัตโนมัติ และ (ถ้ามี) Model/S/N ซึ่งเก็บที่อุปกรณ์ ไม่ใช่ที่ Request

**บรรทัด 17–24**

```tsx
type RequestSectionProps = {
  record: MaintenanceRecord
  device: Device
  canEdit: boolean
  /** Admin / Super Admin — ตั้งสถานะ เสร็จสิ้น ได้ */
  canApprove: boolean
  onSave: (patch: RequestPatch) => Promise<void>
}
```

รับค่า record (Request), device (อุปกรณ์), canEdit (แก้ได้ไหม), canApprove (เป็น Admin / Super Admin — ตั้ง เสร็จสิ้น ได้), onSave (ฟังก์ชันบันทึกของแผง)

**บรรทัด 26**

```tsx
/** เวลาที่จะยืนยันอัตโนมัติ (null = ไม่มี) */
```

คอมเมนต์

**บรรทัด 27**

```tsx
function autoConfirmDue(r: MaintenanceRecord) {
```

ฟังก์ชัน autoConfirmDue: หาเวลาที่งานนี้จะถูกยืนยันอัตโนมัติ

**บรรทัด 28**

```tsx
  if (r.status !== 'รอการยืนยัน' || !r.autoConfirmHours || !r.submittedAt) return null
```

ถ้าไม่ได้อยู่ใน รอการยืนยัน หรือไม่ได้ตั้งยืนยันอัตโนมัติ หรือไม่มีเวลาส่งงาน → ไม่มี

**บรรทัด 29**

```tsx
  const d = new Date(r.submittedAt + r.autoConfirmHours * 3600e3)
```

เวลาส่งงาน + จำนวนชั่วโมงที่ตั้งไว้ (3600e3 = 1 ชั่วโมงเป็นมิลลิวินาที)

**บรรทัด 30**

```tsx
  return `${fmtDate(ymd(d))} ${pad2(d.getHours())}:${pad2(d.getMinutes())} น.`
```

คืนข้อความ เช่น "27-11-2026 09:30 น."

**บรรทัด 31**

```tsx
}
```

ปิดฟังก์ชัน

**บรรทัด 33**

```tsx
/** แปลงชั่วโมงเป็น จำนวน + หน่วย สำหรับช่องแก้ไข */
```

คอมเมนต์

**บรรทัด 34**

```tsx
const splitHours = (h?: number | null) => (!h ? { amount: '', unit: 'day' } : h % 24 === 0 ? { amount: String(h / 24), unit: 'day' } : { amount: String(h), unit: 'hour' })
```

ฟังก์ชัน splitHours: แปลงจำนวนชั่วโมงเป็น "จำนวน + หน่วย" สำหรับช่องแก้ไข — ไม่มีค่า = ช่องว่าง / หาร 24 ลงตัว = วัน / ไม่งั้น = ชั่วโมง

**บรรทัด 36**

```tsx
/** ส่วน Request: Detail (Model / S/N), Service, Description, Location, Work Status, ยืนยันงาน */
```

คอมเมนต์

**บรรทัด 37**

```tsx
export default function RequestSection({ record: r, device: d, canEdit, canApprove, onSave }: RequestSectionProps) {
```

ประกาศชิ้นส่วน RequestSection

**บรรทัด 38**

```tsx
  const [draft, setDraft] = useState<RequestPatch | null>(null)
```

ฉบับร่าง (null = ไม่ได้แก้อยู่)

**บรรทัด 39**

```tsx
  const [auto, setAuto] = useState(splitHours(r.autoConfirmHours))
```

ค่าในช่องแก้เวลายืนยันอัตโนมัติ (จำนวน + หน่วย)

**บรรทัด 40–41**

```tsx
  /** ข้อความผิดพลาดใต้ช่อง Model / S/N / Location (จาก equipmentDetailSchema) */
  const [errors, setErrors] = useState<Partial<Record<'model' | 'sn' | 'location', string>>>({})
```

ข้อความผิดพลาดใต้ช่อง Model / S/N / Location (ได้จากกฎใน equipment.schema)

**บรรทัด 42**

```tsx
  const [saving, setSaving] = useState(false)
```

กำลังบันทึกอยู่ไหม

**บรรทัด 43**

```tsx
  const set = (patch: Partial<RequestPatch>) => setDraft((p) => (p ? { ...p, ...patch } : p))
```

ฟังก์ชันย่อ set: แก้บางช่องในฉบับร่าง

**บรรทัด 45**

```tsx
  function startEdit() {
```

ฟังก์ชัน startEdit (กด Edit)

**บรรทัด 46–54**

```tsx
    setDraft({
      date: r.date,
      service: r.service,
      description: r.description,
      location: r.location,
      status: r.status,
      device: d.hasDetail ? { model: d.model, sn: d.sn } : undefined,
      autoConfirmHours: r.autoConfirmHours ?? null,
    })
```

สร้างฉบับร่างจากค่าจริง — ถ้าอุปกรณ์มี Detail คัดลอก Model และ S/N มาด้วย และคัดลอกเวลายืนยันอัตโนมัติ

**บรรทัด 55**

```tsx
    setErrors({})
```

ล้างข้อความผิดพลาดเดิม

**บรรทัด 56**

```tsx
    setAuto(splitHours(r.autoConfirmHours))
```

ตั้งช่องเวลายืนยันอัตโนมัติจากค่าจริง

**บรรทัด 57**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 59**

```tsx
  /** เปลี่ยนเวลายืนยันอัตโนมัติ (จำนวนว่าง = ปิด) */
```

คอมเมนต์

**บรรทัด 60**

```tsx
  function setAutoConfirm(next: { amount: string; unit: string }) {
```

ฟังก์ชัน setAutoConfirm: เมื่อแก้ช่องจำนวนหรือหน่วย

**บรรทัด 61**

```tsx
    setAuto(next)
```

เก็บค่าในช่อง

**บรรทัด 62**

```tsx
    const unit = AUTO_CONFIRM_UNITS.find((u) => u.key === next.unit)!
```

หาหน่วยที่เลือก

**บรรทัด 63**

```tsx
    const h = Math.round(Number(next.amount) * unit.hours)
```

แปลงเป็นจำนวนชั่วโมง

**บรรทัด 64**

```tsx
    set({ autoConfirmHours: next.amount && h > 0 ? h : null })
```

เก็บลงฉบับร่าง — ถ้าเว้นว่างหรือไม่มากกว่า 0 = ปิดยืนยันอัตโนมัติ (null)

**บรรทัด 65**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 67**

```tsx
  // ช่างตั้ง เสร็จสิ้น เองไม่ได้ (ต้องส่งเป็น รอการยืนยัน) — ยกเว้นงานที่เสร็จสิ้นอยู่แล้ว
```

คอมเมนต์

**บรรทัด 68**

```tsx
  const statusOptions = STATUSES.filter((s) => canApprove || !ADMIN_ONLY_STATUSES.includes(s) || s === r.status)
```

ตัวเลือกสถานะ: Admin เห็นทุกสถานะ / ช่างไม่เห็น เสร็จสิ้น (ยกเว้นงานนั้นเสร็จสิ้นอยู่แล้ว)

**บรรทัด 69**

```tsx
  const due = autoConfirmDue(r)
```

เวลาที่จะยืนยันอัตโนมัติ (ถ้ามี)

**บรรทัด 71**

```tsx
  async function save() {
```

ฟังก์ชัน save (กด Save)

**บรรทัด 72**

```tsx
    if (!draft) return
```

ถ้าไม่มีฉบับร่าง ไม่ต้องทำ

**บรรทัด 73**

```tsx
    if (!draft.date) return toast('กรุณาระบุวันที่', 'err')
```

ถ้าไม่ได้ใส่วันที่ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 74**

```tsx
    // ตรวจ Model / S/N / Location ด้วย schema กลาง (อุปกรณ์ที่ไม่มีแถว Detail ส่ง Model / S/N เป็นค่าว่าง)
```

คอมเมนต์

**บรรทัด 75**

```tsx
    const check = equipmentDetailSchema.safeParse({ model: draft.device?.model ?? '', sn: draft.device?.sn ?? '', location: draft.location })
```

ตรวจ Model / S/N / Location ด้วยกฎกลาง (อุปกรณ์ที่ไม่มี Detail ส่ง Model / S/N เป็นค่าว่าง)

**บรรทัด 76**

```tsx
    if (!check.success) {
```

ถ้าไม่ผ่าน...

**บรรทัด 77–81**

```tsx
      const next: typeof errors = {}
      for (const issue of check.error.issues) {
        const key = issue.path[0] as keyof typeof errors
        next[key] ??= issue.message
      }
```

รวบรวมข้อความผิดพลาดแยกตามช่อง (ช่องละข้อความแรก)

**บรรทัด 82**

```tsx
      setErrors(next)
```

แสดงข้อความใต้ช่อง

**บรรทัด 83**

```tsx
      return toast(check.error.issues[0].message, 'err')
```

แสดงข้อความแรกเป็นสีแดง แล้วหยุด (ยังไม่บันทึก)

**บรรทัด 84**

```tsx
    }
```

ปิดเงื่อนไข

**บรรทัด 85**

```tsx
    setErrors({})
```

ผ่านแล้ว ล้างข้อความผิดพลาด

**บรรทัด 86**

```tsx
    const { model, sn, location } = check.data
```

หยิบค่าที่ผ่านการตรวจแล้ว (ตัดช่องว่างหัวท้ายแล้ว)

**บรรทัด 87**

```tsx
    setSaving(true)
```

ทำเครื่องหมายว่ากำลังบันทึก (ปุ่ม Save ถูกปิด)

**บรรทัด 88**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 89**

```tsx
      await onSave({ ...draft, service: draft.service.trim(), location, device: draft.device ? { model, sn } : undefined })
```

ส่งฉบับร่างให้แผงบันทึก โดยใช้ตำแหน่งและ Model/S/N ที่ผ่านการตรวจ แล้วรอผล

**บรรทัด 90**

```tsx
      setDraft(null)
```

สำเร็จ → ล้างฉบับร่าง กลับเป็นโหมดอ่าน

**บรรทัด 91–93**

```tsx
    } finally {
      setSaving(false)
    }
```

ไม่ว่าสำเร็จหรือพลาด เลิกทำเครื่องหมายกำลังบันทึก (ถ้าพลาด ฉบับร่างยังอยู่ แก้ต่อได้)

**บรรทัด 94**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 96**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 97**

```tsx
    <section className="sec">
```

กล่องส่วน

**บรรทัด 98**

```tsx
      <SectionHeader title="Request" editable={canEdit} editing={!!draft} saving={saving} onEdit={startEdit} onSave={save} onCancel={() => setDraft(null)} />
```

หัวส่วน "Request" พร้อมปุ่ม Edit/Save/Cancel (Cancel = ทิ้งฉบับร่าง)

**บรรทัด 99**

```tsx
      <table className="kv">
```

ตารางหัวข้อ:ค่า

**บรรทัด 100**

```tsx
        <tbody>
```

เนื้อตาราง

**บรรทัด 101–102**

```tsx
          {draft ? (
            <>
```

ถ้ากำลังแก้ แสดงช่องกรอก:

**บรรทัด 103–105**

```tsx
              <KvRow label="Date">
                <input type="date" className="in" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
              </KvRow>
```

วันที่ (ช่องเลือกวัน)

**บรรทัด 106–121**

```tsx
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
```

Detail (เฉพาะอุปกรณ์ที่มี): ช่อง Model และช่อง S/N พร้อมข้อความผิดพลาดใต้แต่ละช่อง

**บรรทัด 122–124**

```tsx
              <KvRow label="Service">
                <input className="in" value={draft.service} onChange={(e) => set({ service: e.target.value })} />
              </KvRow>
```

ช่องบริการ

**บรรทัด 125–127**

```tsx
              <KvRow label="Description" className="tall">
                <textarea className="in" rows={4} value={draft.description} onChange={(e) => set({ description: e.target.value })} />
              </KvRow>
```

ช่องรายละเอียด (กล่องข้อความหลายบรรทัด แถวสูง)

**บรรทัด 128–131**

```tsx
              <KvRow label="Location">
                <input className="in" value={draft.location} onChange={(e) => set({ location: e.target.value })} />
                {errors.location && <div className="field-err">{errors.location}</div>}
              </KvRow>
```

ช่องตำแหน่ง พร้อมข้อความผิดพลาดใต้ช่อง

**บรรทัด 132–140**

```tsx
              <KvRow label="Work Status">
                <select className="in" value={draft.status} onChange={(e) => set({ status: e.target.value as RecordStatus })}>
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </KvRow>
```

ช่องเลือกสถานะงาน — ตัวเลือกตามสิทธิ์ (ช่างไม่เห็น เสร็จสิ้น)

**บรรทัด 141–162**

```tsx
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
```

ช่องยืนยันงาน: ช่องตัวเลข "อัตโนมัติหลังส่งงาน" (ว่าง = ปิด) และช่องเลือกหน่วย ชั่วโมง / วัน

**บรรทัด 163**

```tsx
            </>
```

ปิดกลุ่มโหมดแก้

**บรรทัด 164–165**

```tsx
          ) : (
            <>
```

ไม่ได้แก้ แสดงค่าแบบอ่าน:

**บรรทัด 166–173**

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

**บรรทัด 174**

```tsx
              <KvRow label="Service">{r.service}</KvRow>
```

บริการ

**บรรทัด 175–177**

```tsx
              <KvRow label="Description" className="tall">
                <div className="pre">{r.description}</div>
              </KvRow>
```

รายละเอียด (คงการขึ้นบรรทัดใหม่ไว้)

**บรรทัด 178**

```tsx
              <KvRow label="Location">{r.location}</KvRow>
```

ตำแหน่ง

**บรรทัด 179–181**

```tsx
              <KvRow label="Work Status">
                <StatusBadge status={r.status} />
              </KvRow>
```

สถานะงาน (ป้ายสี)

**บรรทัด 182–188**

```tsx
              <KvRow label="ยืนยันงาน">
                {autoConfirmLabel(r.autoConfirmHours)}
                {due && <div className="muted">จะยืนยันอัตโนมัติ {due}</div>}
                {r.status === 'เสร็จสิ้น' && r.confirmedBy && (
                  <div className="muted">ยืนยันโดย {r.confirmedBy === 'auto' ? 'ระบบ (อัตโนมัติ)' : r.confirmedBy}</div>
                )}
              </KvRow>
```

แถวยืนยันงาน (โหมดอ่าน): ข้อความการตั้งยืนยันอัตโนมัติ, เวลาที่จะยืนยันอัตโนมัติ (ถ้ากำลังรอ), และผู้ยืนยัน (ระบบ หรือ username) ถ้าเสร็จสิ้นแล้ว

**บรรทัด 189–195**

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
