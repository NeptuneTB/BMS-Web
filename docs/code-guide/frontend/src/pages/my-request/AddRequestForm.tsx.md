# `frontend/src/pages/my-request/AddRequestForm.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-request/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../../../../../frontend/src/pages/my-request/AddRequestForm.tsx)

## ไฟล์นี้ทำอะไร

ฟอร์มแจ้ง Request ใหม่ (แผงด้านขวา): วันที่, หมวด, ชื่ออุปกรณ์, บริการ, ตำแหน่ง, รายละเอียด และการตั้งยืนยันอัตโนมัติ
เลือกหมวดแล้วรายชื่ออุปกรณ์จะโหลดตามหมวด เลือกอุปกรณ์แล้วเติมตำแหน่งให้อัตโนมัติ (แก้ได้)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md)
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../../components/ui/Icon.tsx.md)
- [`frontend/src/components/ui/MenuItem.tsx`](../../components/ui/MenuItem.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../../components/ui/PopupMenu.tsx.md)
- [`frontend/src/constants/categories.ts`](../../constants/categories.ts.md)
- [`frontend/src/constants/status.ts`](../../constants/status.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/types/device.ts`](../../types/device.ts.md)
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-request/index.tsx`](index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { useQuery } from '@tanstack/react-query'
```

ดึงตัวโหลดข้อมูล

**บรรทัด 3**

```tsx
import { listEquipment } from '../../api/equipment.api'
```

ดึงฟังก์ชันขอรายการอุปกรณ์

**บรรทัด 4**

```tsx
import { createMyRequest } from '../../api/inspections.api'
```

ดึงฟังก์ชันแจ้ง Request ใหม่

**บรรทัด 5**

```tsx
import { queryKeys } from '../../api/query-keys'
```

ดึงชื่อเรียกกลางของข้อมูล

**บรรทัด 6**

```tsx
import SlidePanel from '../../components/detail/SlidePanel'
```

ดึงกรอบแผงด้านขวา

**บรรทัด 7**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 8**

```tsx
import Icon from '../../components/ui/Icon'
```

ดึงไอคอน

**บรรทัด 9**

```tsx
import MenuItem from '../../components/ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 10**

```tsx
import PopupMenu from '../../components/ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 11**

```tsx
import { CATEGORIES } from '../../constants/categories'
```

ดึงรายชื่อหมวด

**บรรทัด 12**

```tsx
import { AUTO_CONFIRM_UNITS, autoConfirmLabel } from '../../constants/status'
```

ดึงหน่วยเวลายืนยันอัตโนมัติ และตัวสร้างข้อความ

**บรรทัด 13**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 14**

```tsx
import type { DeviceCategory } from '../../types/device'
```

ดึงนิยามหมวดอุปกรณ์

**บรรทัด 15**

```tsx
import { todayStr } from '../../utils/date'
```

ดึงตัวช่วย "วันนี้"

**บรรทัด 16**

```tsx
import { devLabel } from '../../utils/labels'
```

ดึงตัวช่วยชื่ออุปกรณ์

**บรรทัด 18–22**

```tsx
type AddRequestFormProps = {
  /** บันทึกสำเร็จ (id ของรายการใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}
```

รับค่า onDone (ส่งสำเร็จ ได้รหัสงานใหม่) และ onClose

**บรรทัด 24–35**

```tsx
const empty = () => ({
  date: todayStr(),
  cat: '' as DeviceCategory | '',
  deviceId: '',
  service: '',
  location: '',
  description: '',
  // ยืนยันอัตโนมัติ: เมื่อช่างส่งงาน (รอการยืนยัน) แล้วผ่านไปตามเวลานี้ ระบบจะยืนยันเป็น เสร็จสิ้น ให้เอง
  autoConfirm: false,
  autoAmount: '3',
  autoUnit: 'day' as (typeof AUTO_CONFIRM_UNITS)[number]['key'],
})
```

ฟังก์ชัน empty: ค่าเริ่มต้นของฟอร์ม (วันที่ = วันนี้ ช่องอื่นว่าง) และยืนยันอัตโนมัติ: ปิดไว้ ค่าเริ่มต้น 3 วัน
(คอมเมนต์บรรทัด 31: เมื่อช่างส่งงานแล้วผ่านไปตามเวลานี้ ระบบจะยืนยันเป็น เสร็จสิ้น ให้เอง)

**บรรทัด 37**

```tsx
/** แปลงค่าที่เลือกในฟอร์มเป็นจำนวนชั่วโมง (null = ไม่ยืนยันอัตโนมัติ) */
```

คอมเมนต์

**บรรทัด 38**

```tsx
function toHours(f: ReturnType<typeof empty>) {
```

ฟังก์ชัน toHours: แปลงค่าที่เลือกในฟอร์มเป็นจำนวนชั่วโมง

**บรรทัด 39**

```tsx
  if (!f.autoConfirm) return null
```

ไม่ได้ติ๊กยืนยันอัตโนมัติ → null

**บรรทัด 40**

```tsx
  const unit = AUTO_CONFIRM_UNITS.find((u) => u.key === f.autoUnit)!
```

หาหน่วยที่เลือก

**บรรทัด 41**

```tsx
  return Math.round(Number(f.autoAmount) * unit.hours)
```

จำนวน × ชั่วโมงต่อหน่วย (ปัดเป็นจำนวนเต็ม)

**บรรทัด 42**

```tsx
}
```

ปิดฟังก์ชัน

**บรรทัด 44**

```tsx
/** แผงเพิ่ม Request: Date / Device / Device Name / Service / Location / Description / ยืนยันอัตโนมัติ */
```

คอมเมนต์: ช่องในฟอร์ม

**บรรทัด 45**

```tsx
export default function AddRequestForm({ onDone, onClose }: AddRequestFormProps) {
```

ประกาศชิ้นส่วน AddRequestForm

**บรรทัด 46**

```tsx
  const [f, setF] = useState(empty)
```

ค่าในฟอร์ม

**บรรทัด 47**

```tsx
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null)
```

ตำแหน่งที่เปิดเมนู More (null = ปิด)

**บรรทัด 48**

```tsx
  const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))
```

ฟังก์ชันย่อ set: แก้บางช่องในฟอร์ม

**บรรทัด 50**

```tsx
  // Device Name ขึ้นอยู่กับ Device (หมวด) ที่เลือก
```

คอมเมนต์

**บรรทัด 51–55**

```tsx
  const { data: devices = [] } = useQuery({
    queryKey: [...queryKeys.equipment, 'list', f.cat],
    queryFn: () => listEquipment(f.cat as DeviceCategory),
    enabled: !!f.cat,
  })
```

โหลดอุปกรณ์ของหมวดที่เลือก (โหลดเฉพาะเมื่อเลือกหมวดแล้ว)

**บรรทัด 57**

```tsx
  /** เปลี่ยนอุปกรณ์ -> เติม Location ให้ (แก้ไขได้) */
```

คอมเมนต์

**บรรทัด 58**

```tsx
  function onDeviceChange(deviceId: string) {
```

ฟังก์ชัน onDeviceChange รับรหัสอุปกรณ์ที่เลือก

**บรรทัด 59**

```tsx
    const d = devices.find((x) => x.id === deviceId)
```

หาอุปกรณ์นั้นในรายการ

**บรรทัด 60**

```tsx
    set({ deviceId, location: f.location || d?.location || '' })
```

เก็บอุปกรณ์ที่เลือก และถ้าช่องตำแหน่งยังว่าง เติมตำแหน่งของอุปกรณ์ให้

**บรรทัด 61**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 63**

```tsx
  /** บันทึก */
```

คอมเมนต์

**บรรทัด 64**

```tsx
  async function handleSubmit(e?: React.FormEvent) {
```

ฟังก์ชัน handleSubmit (กด Apply)

**บรรทัด 65**

```tsx
    e?.preventDefault()
```

ห้ามเบราว์เซอร์โหลดหน้าใหม่

**บรรทัด 66–68**

```tsx
    if (!f.date || !f.cat || !f.deviceId || !f.service.trim() || !f.location.trim()) {
      return toast('กรุณากรอกช่องที่มีเครื่องหมาย * ให้ครบ', 'err')
    }
```

ถ้ากรอกช่องบังคับ (วันที่ หมวด อุปกรณ์ บริการ ตำแหน่ง) ไม่ครบ แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 69**

```tsx
    const hours = toHours(f)
```

แปลงเวลายืนยันอัตโนมัติเป็นชั่วโมง

**บรรทัด 70**

```tsx
    if (f.autoConfirm && !(hours && hours > 0)) return toast('กรุณาระบุเวลายืนยันอัตโนมัติเป็นตัวเลขมากกว่า 0', 'err')
```

ถ้าติ๊กไว้แต่ใส่จำนวนไม่ถูก (ไม่มากกว่า 0) แสดงข้อความสีแดงแล้วหยุด

**บรรทัด 71–78**

```tsx
    const id = await createMyRequest({
      deviceId: f.deviceId,
      date: f.date,
      service: f.service.trim(),
      location: f.location.trim(),
      description: f.description.trim(),
      autoConfirmHours: hours,
    })
```

ส่ง Request ใหม่ (ตัดช่องว่างหัวท้าย) พร้อมเวลายืนยันอัตโนมัติ แล้วรอรหัสงานใหม่

**บรรทัด 79**

```tsx
    toast('ส่ง Request เรียบร้อย')
```

แสดง "ส่ง Request เรียบร้อย"

**บรรทัด 80**

```tsx
    onDone(id)
```

ส่งรหัสงานใหม่ออกไป

**บรรทัด 81**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 83–87**

```tsx
  const req = (t: string) => (
    <span>
      {t} <b className="req">*</b>
    </span>
  )
```

ฟังก์ชันย่อ req: ป้ายชื่อช่องพร้อมดอกจันสีแดง (ช่องบังคับ)

**บรรทัด 89**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 90–108**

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

**บรรทัด 109**

```tsx
      <form className="form-grid" onSubmit={handleSubmit}>
```

ฟอร์ม — ส่งแล้วเรียก handleSubmit

**บรรทัด 110–113**

```tsx
        <label className="f-label">{req('Date')}</label>
        <div className="f-ctl">
          <input type="date" className="in gray" required value={f.date} onChange={(e) => set({ date: e.target.value })} />
        </div>
```

ช่องวันที่ (บังคับ)

**บรรทัด 115–125**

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

**บรรทัด 127–137**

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

**บรรทัด 139–142**

```tsx
        <label className="f-label">{req('Service')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={80} value={f.service} onChange={(e) => set({ service: e.target.value })} />
        </div>
```

ช่องบริการ (บังคับ ไม่เกิน 80 ตัวอักษร)

**บรรทัด 144–147**

```tsx
        <label className="f-label">{req('Location')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={80} value={f.location} onChange={(e) => set({ location: e.target.value })} />
        </div>
```

ช่องตำแหน่ง (บังคับ ไม่เกิน 80 ตัวอักษร)

**บรรทัด 149–152**

```tsx
        <label className="f-label">Description</label>
        <div className="f-ctl">
          <textarea className="in gray" rows={4} maxLength={500} value={f.description} onChange={(e) => set({ description: e.target.value })} />
        </div>
```

ช่องรายละเอียด (ไม่บังคับ ไม่เกิน 500 ตัวอักษร)

**บรรทัด 154**

```tsx
        <label className="f-label">ยืนยันงาน</label>
```

ป้ายชื่อช่อง "ยืนยันงาน"

**บรรทัด 155**

```tsx
        <div className="f-ctl auto-confirm">
```

กล่องช่องยืนยันงาน

**บรรทัด 156–159**

```tsx
          <label className="chk">
            <input type="checkbox" checked={f.autoConfirm} onChange={(e) => set({ autoConfirm: e.target.checked })} />
            ยืนยันอัตโนมัติเมื่อส่งงานแล้วผ่านไป
          </label>
```

ช่องติ๊ก "ยืนยันอัตโนมัติเมื่อส่งงานแล้วผ่านไป"

**บรรทัด 160–179**

```tsx
          {f.autoConfirm && (
            <div className="auto-row">
              <input
                className="in gray"
                type="number"
                min={1}
                inputMode="numeric"
                value={f.autoAmount}
                onChange={(e) => set({ autoAmount: e.target.value })}
                aria-label="จำนวน"
              />
              <select className="in gray" value={f.autoUnit} onChange={(e) => set({ autoUnit: e.target.value as typeof f.autoUnit })} aria-label="หน่วย">
                {AUTO_CONFIRM_UNITS.map((u) => (
                  <option key={u.key} value={u.key}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          )}
```

ถ้าติ๊กไว้ แสดงช่องจำนวน (ตัวเลขอย่างน้อย 1) และช่องเลือกหน่วย ชั่วโมง / วัน

**บรรทัด 180**

```tsx
          <small className="muted">{autoConfirmLabel(toHours(f))} — ระหว่างนี้ Admin ยืนยันหรือส่งกลับแก้ไขได้ตลอด</small>
```

ข้อความสรุปสิ่งที่เลือก เช่น "ยืนยันอัตโนมัติหลังส่งงาน 3 วัน" และบอกว่าระหว่างนี้ Admin ยืนยันหรือส่งกลับแก้ไขได้ตลอด

**บรรทัด 181**

```tsx
        </div>
```

ปิดกล่องช่องยืนยันงาน

**บรรทัด 183–190**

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

**บรรทัด 191–194**

```tsx
      </form>
    </SlidePanel>
  )
}
```

ปิดฟอร์ม ปิดแผง ปิดการส่งคืน และปิดชิ้นส่วน
