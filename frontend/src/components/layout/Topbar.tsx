import Icon from '../ui/Icon'
import NotificationBell from './NotificationBell'
import ProfileMenu from './ProfileMenu'

type TopbarProps = {
  /** ปุ่มเมนู (จอเล็ก) */
  onMenu?: () => void
}

/** แถบบน: ปุ่มเมนู (มือถือ) + กระดิ่ง + Profile — ไอคอนสีขาวทุกหน้า */
export default function Topbar({ onMenu }: TopbarProps) {
  return (
    <header className="topbar">
      <button className="tb-btn burger" type="button" aria-label="Menu" onClick={onMenu}>
        <Icon name="menu" size={28} />
      </button>
      <div className="grow" />
      <NotificationBell />
      <ProfileMenu />
    </header>
  )
}
