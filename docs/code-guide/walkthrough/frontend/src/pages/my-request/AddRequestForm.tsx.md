# `frontend/src/pages/my-request/AddRequestForm.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ฟอร์มแจ้ง Request ใหม่ (แผงด้านขวา): วันที่, หมวด, ชื่ออุปกรณ์, บริการ, ตำแหน่ง, รายละเอียด
เลือกหมวดแล้วรายชื่ออุปกรณ์จะโหลดตามหมวด เลือกอุปกรณ์แล้วเติมตำแหน่งให้อัตโนมัติ (แก้ได้)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (25 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 26**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 27**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 28**

```tsx
import { listEquipment } from '../../api/equipment.api'
```

ดึงฟังก์ชันขอรายการอุปกรณ์

**บรรทัด 29**

```tsx
import { createMyRequest } from '../../api/inspections.api'
```

ดึงฟังก์ชันแจ้ง Request ใหม่

**บรรทัด 30**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 31**

```tsx
import SlidePanel from '../../components/detail/SlidePanel'
```

ดึงกรอบแผงด้านขวา

**บรรทัด 32**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 33**

```tsx
import Icon from '../../components/ui/Icon'
```

ดึงไอคอน

**บรรทัด 34**

```tsx
import MenuItem from '../../components/ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 35**

```tsx
import PopupMenu from '../../components/ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 36**

```tsx
import { CATEGORIES } from '../../constants/categories'
```

ดึงรายชื่อหมวด

**บรรทัด 37**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 38**

```tsx
import type { DeviceCategory } from '../../types/device'
```

ดึงนิยามหมวดอุปกรณ์

**บรรทัด 39**

```tsx
import { todayStr } from '../../utils/date'
```

ดึงตัวช่วย "วันนี้"

**บรรทัด 40**

```tsx
import { devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่ออุปกรณ์

**บรรทัด 42–46**

```tsx
type AddRequestFormProps = {
  /** บันทึกสำเร็จ (id ของรายการใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}
```

รับค่า onDone (ส่งสำเร็จ ได้รหัสงานใหม่) และ onClose

**บรรทัด 48**

```tsx
const empty = () => ({ date: todayStr(), cat: '' as DeviceCategory | '', deviceId: '', service: '', location: '', description: '' })
```

ฟังก์ชัน empty: ค่าเริ่มต้นของฟอร์ม (วันที่ = วันนี้ ช่องอื่นว่าง)

**บรรทัด 50**

```tsx
/** แผงเพิ่ม Request: Date / Device / Device Name / Service / Location / Description */
```

คอมเมนต์

**บรรทัด 51**

```tsx
export default function AddRequestForm({ onDone, onClose }: AddRequestFormProps) {
```

ประกาศชิ้นส่วน AddRequestForm

**บรรทัด 52**

```tsx
  const [f, setF] = useState(empty)
```

ค่าในฟอร์ม

**บรรทัด 53**

```tsx
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null)
```

ตำแหน่งที่เปิดเมนู More (null = ปิด)

**บรรทัด 54**

```tsx
  const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))
```

ฟังก์ชันย่อ set: แก้บางช่องในฟอร์ม

**บรรทัด 56**

```tsx
  // Device Name ขึ้นอยู่กับ Device (หมวด) ที่เลือก
```

คอมเมนต์

**บรรทัด 57–61**

```tsx
  const { data: devices = [] } = useQuery({
    queryKey: [...queryKeys.equipment, 'list', f.cat],
    queryFn: () => listEquipment(f.cat as DeviceCategory),
    enabled: !!f.cat,
  })
```

โหลดอุปกรณ์ของหมวดที่เลือก (โหลดเฉพาะเมื่อเลือกหมวดแล้ว)

**บรรทัด 63**

```tsx
  /** เปลี่ยนอุปกรณ์ -> เติม Location ให้ (แก้ไขได้) */
```

คอมเมนต์

**บรรทัด 64**

```tsx
  function onDeviceChange(deviceId: string) {
```

ฟังก์ชัน onDeviceChange รับรหัสอุปกรณ์ที่เลือก

**บรรทัด 65**

```tsx
    const d = devices.find((x) => x.id === deviceId)
```

หาอุปกรณ์นั้นในรายการ

**บรรทัด 66**

```tsx
    set({ deviceId, location: f.location || d?.location || '' })
```

เก็บอุปกรณ์ที่เลือก และถ้าช่องตำแหน่งยังว่าง เติมตำแหน่งของอุปกรณ์ให้

**บรรทัด 67**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 69**

```tsx
  /** บันทึก */
```

คอมเมนต์

**บรรทัด 70**

```tsx
  async function handleSubmit(e?: React.FormEvent) {
```

ฟังก์ชัน handleSubmit (กด Apply)

**บรรทัด 71**

```tsx
    e?.preventDefault()
```

ห้ามเบราว์เซอร์โหลดหน้าใหม่

**บรรทัด 72–74**

```tsx
    if (!f.date || !f.cat || !f.deviceId || !f.service.trim() || !f.location.trim()) {
      return toast('กรุณากรอกช่องที่มีเครื่องหมาย * ให้ครบ', 'err')
    }
```

ถ้ากรอกช่องบังคับ (วันที่ หมวด อุปกรณ์ บริการ ตำแหน่ง) ไม่ครบ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 75–81**

```tsx
    const id = await createMyRequest({
      deviceId: f.deviceId,
      date: f.date,
      service: f.service.trim(),
      location: f.location.trim(),
      description: f.description.trim(),
    })
```

ส่ง Request ใหม่ (ตัดช่องว่างหัวท้าย) แล้วรอรหัสงานใหม่

**บรรทัด 82**

```tsx
    toast('ส่ง Request เรียบร้อย')
```

แสดง "ส่ง Request เรียบร้อย"

**บรรทัด 83**

```tsx
    onDone(id)
```

ส่งรหัสงานใหม่ออกไป

**บรรทัด 84**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 86–90**

```tsx
  const req = (t: string) => (
    <span>
      {t} <b className="req">*</b>
    </span>
  )
```

ฟังก์ชันย่อ req: ป้ายชื่อช่องพร้อมดอกจันสีแดง (ช่องบังคับ)

**บรรทัด 92**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 93–111**

```tsx
    <SlidePanel
      open
      onClose={onClose}
      head={
        <>
          <div className="p-spacer" />
          <div className="split">
            <span className="split-l">More</span>
            <button className="split-r" type="button" aria-label="More" onClick={(e) => setMoreAnchor(moreAnchor ? null : e.currentTarget.parentElement)}>
              <Icon name="chevron" size={16} />
            </button>
          </div>
          <PopupMenu anchor={moreAnchor} onClose={() => setMoreAnchor(null)}>
            <MenuItem label="Reset form" onClick={() => setF(empty())} />
            <MenuItem label="Close" onClick={onClose} />
          </PopupMenu>
        </>
      }
    >
```

กรอบแผงด้านขวา หัวแผงมีเมนู More สองรายการ: Reset form (ล้างฟอร์ม) และ Close (ปิดแผง)

**บรรทัด 112**

```tsx
      <form className="form-grid" onSubmit={handleSubmit}>
```

ฟอร์ม — ส่งแล้วเรียก handleSubmit

**บรรทัด 113–116**

```tsx
        <label className="f-label">{req('Date')}</label>
        <div className="f-ctl">
          <input type="date" className="in gray" required value={f.date} onChange={(e) => set({ date: e.target.value })} />
        </div>
```

ช่องวันที่ (บังคับ)

**บรรทัด 118–128**

```tsx
        <label className="f-label">{req('Device')}</label>
        <div className="f-ctl">
          <select className="in gray" value={f.cat} onChange={(e) => set({ cat: e.target.value as DeviceCategory, deviceId: '' })}>
            <option value="" />
            {CATEGORIES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
```

ช่องเลือกหมวด (บังคับ) — เปลี่ยนหมวดแล้วล้างอุปกรณ์ที่เลือกไว้ / ตัวเลือกสร้างจากรายชื่อหมวด

**บรรทัด 130–140**

```tsx
        <label className="f-label">{req('Device Name')}</label>
        <div className="f-ctl">
          <select className="in gray" value={f.deviceId} onChange={(e) => onDeviceChange(e.target.value)}>
            <option value="" />
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {devLabel(d)}
              </option>
            ))}
          </select>
        </div>
```

ช่องเลือกอุปกรณ์ (บังคับ) — ตัวเลือกจากอุปกรณ์ของหมวดที่โหลดมา

**บรรทัด 142–145**

```tsx
        <label className="f-label">{req('Service')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={80} value={f.service} onChange={(e) => set({ service: e.target.value })} />
        </div>
```

ช่องบริการ (บังคับ ไม่เกิน 80 ตัวอักษร)

**บรรทัด 147–150**

```tsx
        <label className="f-label">{req('Location')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={80} value={f.location} onChange={(e) => set({ location: e.target.value })} />
        </div>
```

ช่องตำแหน่ง (บังคับ ไม่เกิน 80 ตัวอักษร)

**บรรทัด 152–155**

```tsx
        <label className="f-label">Description</label>
        <div className="f-ctl">
          <textarea className="in gray" rows={4} maxLength={500} value={f.description} onChange={(e) => set({ description: e.target.value })} />
        </div>
```

ช่องรายละเอียด (ไม่บังคับ ไม่เกิน 500 ตัวอักษร)

**บรรทัด 157–164**

```tsx
        <div className="f-actions">
          <Button icon="reset" onClick={() => setF(empty())}>
            Reset
          </Button>
          <Button icon="check" type="submit">
            Apply
          </Button>
        </div>
```

ปุ่ม Reset (ล้างฟอร์ม) และปุ่ม Apply (ส่งฟอร์ม)

**บรรทัด 165–168**

```tsx
      </form>
    </SlidePanel>
  )
}
```

ปิดฟอร์ม ปิดแผง ปิดการส่งคืน และปิดชิ้นส่วน
