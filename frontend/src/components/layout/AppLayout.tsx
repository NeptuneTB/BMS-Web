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
