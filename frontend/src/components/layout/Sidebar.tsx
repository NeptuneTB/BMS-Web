import { NavLink } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { usePermission } from '../../hooks/usePermission'

type SidebarProps = {
  currentRoute: string
}

const navCls = ({ isActive }: { isActive: boolean }) => 'nav-item' + (isActive ? ' active' : '')

/** เมนูซ้าย: Home / UPS / Battery / Chiller / Electrical / งาน (Dashboard, Work Order, คำขอเลื่อน-ข้ามรอบ, รายงาน) / จัดการบัญชี / ตั้งค่า / My Request */
export default function Sidebar({ currentRoute }: SidebarProps) {
  const perm = usePermission()
  const staff = perm.canManageStaff()
  const admins = perm.canManageAdmins()
  void currentRoute

  return (
    <aside className="sidebar">
      <div className="brand">Building management system (BMS)</div>
      <hr className="brand-line" />
      <nav className="nav" aria-label="Main">
        <NavLink to={ROUTES.home} end className={navCls}>Home</NavLink>
        <NavLink to={ROUTES.ups} className={navCls}>UPS</NavLink>
        <NavLink to={ROUTES.battery} className={navCls}>Battery</NavLink>
        <NavLink to={ROUTES.chiller} className={navCls}>Chiller</NavLink>
        <NavLink to={ROUTES.electrical} className={navCls}>Electrical System</NavLink>
        <div className="nav-sep">งาน</div>
        {perm.canViewDashboard() && <NavLink to={ROUTES.dashboard} className={navCls}>Dashboard</NavLink>}
        <NavLink to={ROUTES.workOrders} className={navCls}>Work Order</NavLink>
        {perm.canReviewSchedule() && <NavLink to={ROUTES.scheduleChanges} className={navCls}>คำขอเลื่อน / ข้ามรอบ</NavLink>}
        {perm.canExportReports() && <NavLink to={ROUTES.reports} className={navCls}>รายงาน</NavLink>}
        {(staff || admins || perm.canSettings()) && <div className="nav-sep">Admin</div>}
        {staff && <NavLink to={ROUTES.manageTech} className={navCls}>จัดการบัญชีช่าง</NavLink>}
        {staff && <NavLink to={ROUTES.manageUser} className={navCls}>จัดการบัญชีผู้ใช้ทั่วไป</NavLink>}
        {admins && <NavLink to={ROUTES.manageAdmin} className={navCls}>จัดการบัญชี Admin</NavLink>}
        {perm.canSettings() && <NavLink to={ROUTES.settings} className={navCls}>ตั้งค่า</NavLink>}
      </nav>
      <div className="grow" />
      {perm.canMyRequest() && (
        <NavLink to={ROUTES.myRequest} className={(s) => navCls(s) + ' bottom'}>
          My Request
        </NavLink>
      )}
    </aside>
  )
}
