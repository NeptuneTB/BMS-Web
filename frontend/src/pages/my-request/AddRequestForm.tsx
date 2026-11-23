/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟอร์มแจ้ง Request ใหม่: วันที่ อุปกรณ์ บริการ ตำแหน่ง รายละเอียด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/equipment.api.ts
 *   - api/inspections.api.ts
 *   - api/query-keys.ts
 *   - components/detail/SlidePanel.tsx
 *   - components/ui/Button.tsx
 *   - components/ui/Icon.tsx
 *   - components/ui/MenuItem.tsx
 *   - components/ui/PopupMenu.tsx
 *   - constants/categories.ts
 *   - hooks/useToast.ts
 *   - types/device.ts
 *   - utils/date.ts
 *   - …และอีก 1 ไฟล์ (ดู docs/code-guide/file-map.md)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/my-request/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { listEquipment } from '../../api/equipment.api'
import { createMyRequest } from '../../api/inspections.api'
import { queryKeys } from '../../api/query-keys'
import SlidePanel from '../../components/detail/SlidePanel'
import Button from '../../components/ui/Button'
import Icon from '../../components/ui/Icon'
import MenuItem from '../../components/ui/MenuItem'
import PopupMenu from '../../components/ui/PopupMenu'
import { CATEGORIES } from '../../constants/categories'
import { toast } from '../../hooks/useToast'
import type { DeviceCategory } from '../../types/device'
import { todayStr } from '../../utils/date'
import { devLabel } from '../../utils/labels'

type AddRequestFormProps = {
  /** บันทึกสำเร็จ (id ของรายการใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}

const empty = () => ({ date: todayStr(), cat: '' as DeviceCategory | '', deviceId: '', service: '', location: '', description: '' })

/** แผงเพิ่ม Request: Date / Device / Device Name / Service / Location / Description */
export default function AddRequestForm({ onDone, onClose }: AddRequestFormProps) {
  const [f, setF] = useState(empty)
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null)
  const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))

  // Device Name ขึ้นอยู่กับ Device (หมวด) ที่เลือก
  const { data: devices = [] } = useQuery({
    queryKey: [...queryKeys.equipment, 'list', f.cat],
    queryFn: () => listEquipment(f.cat as DeviceCategory),
    enabled: !!f.cat,
  })

  /** เปลี่ยนอุปกรณ์ -> เติม Location ให้ (แก้ไขได้) */
  function onDeviceChange(deviceId: string) {
    const d = devices.find((x) => x.id === deviceId)
    set({ deviceId, location: f.location || d?.location || '' })
  }

  /** บันทึก */
  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    if (!f.date || !f.cat || !f.deviceId || !f.service.trim() || !f.location.trim()) {
      return toast('กรุณากรอกช่องที่มีเครื่องหมาย * ให้ครบ', 'err')
    }
    const id = await createMyRequest({
      deviceId: f.deviceId,
      date: f.date,
      service: f.service.trim(),
      location: f.location.trim(),
      description: f.description.trim(),
    })
    toast('ส่ง Request เรียบร้อย')
    onDone(id)
  }

  const req = (t: string) => (
    <span>
      {t} <b className="req">*</b>
    </span>
  )

  return (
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
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="f-label">{req('Date')}</label>
        <div className="f-ctl">
          <input type="date" className="in gray" required value={f.date} onChange={(e) => set({ date: e.target.value })} />
        </div>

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

        <label className="f-label">{req('Service')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={80} value={f.service} onChange={(e) => set({ service: e.target.value })} />
        </div>

        <label className="f-label">{req('Location')}</label>
        <div className="f-ctl">
          <input className="in gray" maxLength={80} value={f.location} onChange={(e) => set({ location: e.target.value })} />
        </div>

        <label className="f-label">Description</label>
        <div className="f-ctl">
          <textarea className="in gray" rows={4} maxLength={500} value={f.description} onChange={(e) => set({ description: e.target.value })} />
        </div>

        <div className="f-actions">
          <Button icon="reset" onClick={() => setF(empty())}>
            Reset
          </Button>
          <Button icon="check" type="submit">
            Apply
          </Button>
        </div>
      </form>
    </SlidePanel>
  )
}
