import { useState } from 'react'
import { CATEGORIES } from '../../constants/categories'
import type { Device } from '../../types/device'
import { devLabel } from '../../utils/labels'
import Icon from './Icon'
import MenuItem from './MenuItem'
import PopupMenu from './PopupMenu'

type DeviceSelectProps = {
  devices: Device[]
  value: string
  onChange: (id: string) => void
  placeholder?: string
}

/** ช่องเลือกอุปกรณ์ (แทน <select> — กำหนดความสูงรายการได้ และแยกกลุ่มตามหมวด) */
export default function DeviceSelect({ devices, value, onChange, placeholder = 'เลือกอุปกรณ์' }: DeviceSelectProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const selected = devices.find((d) => d.id === value)

  return (
    <>
      <button
        type="button"
        className="in device-select"
        aria-haspopup="listbox"
        aria-expanded={!!anchor}
        onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}
      >
        <span className={selected ? '' : 'muted'}>{selected ? devLabel(selected) : placeholder}</span>
        <Icon name="chevron" size={14} />
      </button>
      <PopupMenu anchor={anchor} align="left" onClose={() => setAnchor(null)} className="device-menu">
        <div role="listbox">
          {CATEGORIES.map((c) => {
            const list = devices.filter((d) => d.cat === c.key)
            if (!list.length) return null
            return (
              <div key={c.key}>
                <div className="device-menu-group">{c.label}</div>
                {list.map((d) => (
                  <MenuItem
                    key={d.id}
                    className={d.id === value ? 'active' : ''}
                    label={devLabel(d)}
                    onClick={() => onChange(d.id)}
                  />
                ))}
              </div>
            )
          })}
        </div>
      </PopupMenu>
    </>
  )
}
