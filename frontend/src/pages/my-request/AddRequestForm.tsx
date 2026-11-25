import { MAX_RECURRENCE_INTERVAL } from '@bms/shared'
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
import { AUTO_CONFIRM_UNITS, autoConfirmLabel, RECURRENCE_UNITS, recurrenceLabel } from '../../constants/status'
import { toast } from '../../hooks/useToast'
import type { DeviceCategory } from '../../types/device'
import type { RecurrenceUnit } from '../../types/record'
import { todayStr } from '../../utils/date'
import { devLabel } from '../../utils/labels'

type AddRequestFormProps = {
  /** บันทึกสำเร็จ (id ของรายการใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}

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
  // รอบตรวจ: ทุก N วัน / สัปดาห์ / เดือน / ปี (นับจากวันที่กำหนด) — ไม่เลือก = ครั้งเดียว
  recurUnit: '' as RecurrenceUnit | '',
  recurInterval: '1',
})

/** แปลงค่าที่เลือกในฟอร์มเป็นจำนวนชั่วโมง (null = ไม่ยืนยันอัตโนมัติ) */
function toHours(f: ReturnType<typeof empty>) {
  if (!f.autoConfirm) return null
  const unit = AUTO_CONFIRM_UNITS.find((u) => u.key === f.autoUnit)!
  return Math.round(Number(f.autoAmount) * unit.hours)
}

/** แผงเพิ่ม Request: Date / Device / Device Name / Service / Location / Description / ยืนยันอัตโนมัติ */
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
    const hours = toHours(f)
    if (f.autoConfirm && !(hours && hours > 0)) return toast('กรุณาระบุเวลายืนยันอัตโนมัติเป็นตัวเลขมากกว่า 0', 'err')
    const interval = Math.round(Number(f.recurInterval))
    if (f.recurUnit && !(interval >= 1 && interval <= MAX_RECURRENCE_INTERVAL)) return toast(`รอบตรวจต้องเป็น 1–${MAX_RECURRENCE_INTERVAL}`, 'err')
    const id = await createMyRequest({
      deviceId: f.deviceId,
      date: f.date,
      service: f.service.trim(),
      location: f.location.trim(),
      description: f.description.trim(),
      autoConfirmHours: hours,
      ...(f.recurUnit ? { recurrenceUnit: f.recurUnit, recurrenceInterval: interval } : {}),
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

        <label className="f-label">รอบตรวจ</label>
        <div className="f-ctl auto-confirm">
          <div className="auto-row">
            <select className="in gray" value={f.recurUnit} onChange={(e) => set({ recurUnit: e.target.value as RecurrenceUnit | '' })} aria-label="หน่วยรอบตรวจ">
              <option value="">ครั้งเดียว (ไม่มีรอบ)</option>
              {RECURRENCE_UNITS.map((u) => (
                <option key={u.key} value={u.key}>
                  ทุก N {u.label}
                </option>
              ))}
            </select>
            {f.recurUnit && (
              <input
                className="in gray"
                type="number"
                min={1}
                max={MAX_RECURRENCE_INTERVAL}
                inputMode="numeric"
                value={f.recurInterval}
                onChange={(e) => set({ recurInterval: e.target.value })}
                aria-label="ทุกกี่หน่วย"
              />
            )}
          </div>
          <small className="muted">
            {f.recurUnit ? recurrenceLabel({ unit: f.recurUnit, interval: Number(f.recurInterval) || 1 }) : recurrenceLabel(null)}
            {f.recurUnit && ' — เมื่อรอบนี้เสร็จสิ้นหรือข้ามรอบ ระบบสร้างรอบถัดไปให้ (นับจากวันที่กำหนด)'}
          </small>
        </div>

        <label className="f-label">ยืนยันงาน</label>
        <div className="f-ctl auto-confirm">
          <label className="chk">
            <input type="checkbox" checked={f.autoConfirm} onChange={(e) => set({ autoConfirm: e.target.checked })} />
            ยืนยันอัตโนมัติเมื่อส่งงานแล้วผ่านไป
          </label>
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
          <small className="muted">{autoConfirmLabel(toHours(f))} — ระหว่างนี้ Admin ยืนยันหรือส่งกลับแก้ไขได้ตลอด</small>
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
