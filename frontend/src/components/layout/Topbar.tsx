/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   แถบสีม่วงด้านบน มีปุ่มเปิดเมนู (จอเล็ก) กระดิ่งแจ้งเตือน และเมนูโปรไฟล์
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/layout/NotificationBell.tsx
 *   - components/layout/ProfileMenu.tsx
 *   - components/ui/Icon.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/layout/AppLayout.tsx
 * ── จบคู่มือไฟล์ ──
 */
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
