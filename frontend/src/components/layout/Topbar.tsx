import { NavLink } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import Icon from '../ui/Icon'
import NotificationBell from './NotificationBell'
import ProfileMenu from './ProfileMenu'

type TopbarProps = {
  onMenu?: () => void
}

/** แถบบน: ปุ่มเมนู (มือถือ) + ปุ่มคู่มือการใช้งาน (ซ้ายสุด) + กระดิ่ง + Profile — ไอคอนสีขาวทุกหน้า */
export default function Topbar({ onMenu }: TopbarProps) {
  return (
    <header className="topbar">
      <button className="tb-btn burger" type="button" aria-label="Menu" onClick={onMenu}>
        <Icon name="menu" size={28} />
      </button>
      <NavLink to={ROUTES.manual} className="tb-link" title="คู่มือการใช้งาน">
        <Icon name="book" size={24} />
        <span>คู่มือการใช้งาน</span>
      </NavLink>
      <div className="grow" />
      <NotificationBell />
      <ProfileMenu />
    </header>
  )
}
