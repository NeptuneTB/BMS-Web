/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   เมนูไอคอนคนมุมขวาบน: ไปหน้า My Account, เข้าสู่ระบบ/สลับบัญชี, ออกจากระบบ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Avatar.tsx
 *   - components/ui/MenuItem.tsx
 *   - components/ui/PopupMenu.tsx
 *   - config/routes.ts
 *   - hooks/useAuth.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/layout/Topbar.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../hooks/useAuth'
import { fullName, roleLabel } from '../../utils/labels'
import Avatar from '../ui/Avatar'
import MenuItem from '../ui/MenuItem'
import PopupMenu from '../ui/PopupMenu'

/** เมนูมุมบนขวา: My Account / Login (สลับบัญชี) / Logout */
export default function ProfileMenu() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  /** ไปหน้า My Account */
  function goMyAccount() {
    navigate(ROUTES.myAccount)
  }

  /** สลับบัญชี */
  function switchAccount() {
    navigate(ROUTES.login)
  }

  /** ออกจากระบบ */
  async function handleLogout() {
    await logout()
    navigate(ROUTES.login)
  }

  return (
    <>
      <button
        className="tb-btn profile"
        type="button"
        aria-label="Profile"
        title={fullName(user)}
        onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}
      >
        <Avatar user={user} size={46} />
      </button>
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="profile-menu">
        <div className="pm-head">
          <b>{fullName(user) || 'ยังไม่ได้เข้าสู่ระบบ'}</b>
          <span>{roleLabel(user)}</span>
        </div>
        <MenuItem className="tab" label="My Account" onClick={goMyAccount} />
        <MenuItem className="tab" label={<>Login<small> สลับบัญชี</small></>} onClick={switchAccount} />
        <MenuItem className="tab" danger label="Logout" onClick={handleLogout} />
      </PopupMenu>
    </>
  )
}
