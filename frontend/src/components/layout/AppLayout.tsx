/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   โครงหน้าหลักของทุกหน้า: เมนูซ้าย (Sidebar) + แถบด้านบน (Topbar) +
 *   พื้นที่เนื้อหาตรงกลางที่เปลี่ยนไปตามหน้าที่เปิด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/layout/Sidebar.tsx
 *   - components/layout/Topbar.tsx
 *   - config/routes.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { catLabel } from '../../utils/labels'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const TITLES: Record<string, string> = {
  [ROUTES.home]: 'Home',
  [ROUTES.myRequest]: 'My Request',
  [ROUTES.myAccount]: 'My Account',
}

type AppLayoutProps = {
  children?: React.ReactNode
}

/** โครงหน้า: Sidebar + Topbar + เนื้อหา (หน้าในเส้นทางย่อยแสดงที่ <Outlet />) */
export default function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation()
  // มือถือ: เปิด/ปิด Sidebar — จำ path ตอนเปิดไว้ เปลี่ยนหน้าแล้วจึงปิดเอง
  const [navOpenAt, setNavOpenAt] = useState<string | null>(null)
  const navOpen = navOpenAt === pathname
  const section = '/' + (pathname.split('/')[1] ?? '')

  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen)
  }, [navOpen])

  useEffect(() => {
    const title = TITLES[section] ?? (section.startsWith('/manage') ? 'จัดการบัญชี' : catLabel(section.slice(1)))
    document.title = `${title} · BMS`
  }, [section])

  return (
    <div className="shell">
      <Sidebar currentRoute={pathname} />
      <div className="main">
        <Topbar onMenu={() => setNavOpenAt(navOpen ? null : pathname)} />
        <main id="view" className="view">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  )
}
