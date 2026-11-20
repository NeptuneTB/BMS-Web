import { AuthProvider } from './context/AuthContext'
import { ROUTES } from './config/routes'
import Home from './pages/home'
import Ups from './pages/ups'
import Battery from './pages/battery'
import Chiller from './pages/chiller'
import ElectricalSystem from './pages/electrical-system'
import MyRequest from './pages/my-request'
import MyAccount from './pages/my-account'
import ManageTech from './pages/manage-tech'
import ManageUser from './pages/manage-user'
import ManageAdmin from './pages/manage-admin'
import LoginPage from './pages/login'
import AuthCallback from './pages/auth-callback'
import Dashboard from './pages/dashboard'
import Buildings from './pages/buildings'
import Locations from './pages/locations'
import EquipmentList from './pages/equipment'
import MaintenancePlans from './pages/maintenance-plans'
import InspectionTemplates from './pages/inspection-templates'
import Inspections from './pages/inspections'
import WorkOrders from './pages/work-orders'
import Reports from './pages/reports'
import Notifications from './pages/notifications'
import AuditLogs from './pages/audit-logs'
import Settings from './pages/settings'
import './App.css'

/** ตาราง route -> หน้า */
export const PAGES = {
  [ROUTES.login]: LoginPage,
  [ROUTES.home]: Home,
  [ROUTES.ups]: Ups,
  [ROUTES.battery]: Battery,
  [ROUTES.chiller]: Chiller,
  [ROUTES.electrical]: ElectricalSystem,
  [ROUTES.myRequest]: MyRequest,
  [ROUTES.myAccount]: MyAccount,
  [ROUTES.manageTech]: ManageTech,
  [ROUTES.manageUser]: ManageUser,
  [ROUTES.manageAdmin]: ManageAdmin,
  [ROUTES.authCallback]: AuthCallback,
  [ROUTES.dashboard]: Dashboard,
  [ROUTES.buildings]: Buildings,
  [ROUTES.locations]: Locations,
  [ROUTES.equipment]: EquipmentList,
  [ROUTES.maintenancePlans]: MaintenancePlans,
  [ROUTES.inspectionTemplates]: InspectionTemplates,
  [ROUTES.inspections]: Inspections,
  [ROUTES.workOrders]: WorkOrders,
  [ROUTES.reports]: Reports,
  [ROUTES.notifications]: Notifications,
  [ROUTES.auditLogs]: AuditLogs,
  [ROUTES.settings]: Settings,
}

/** ตรวจสิทธิ์เข้าหน้า (ตามบทบาท) */
function isAllowed(route: string) {
  // TODO
  void route
}

/** Router: ยังไม่ล็อกอิน -> Login, ไม่มีสิทธิ์ -> Home */
function Router() {
  // TODO
  void isAllowed
  return null
}

export default function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  )
}
