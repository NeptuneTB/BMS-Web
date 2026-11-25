import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import { ROUTES } from '../../config/routes'
import AuditLogs from '../../pages/audit-logs'
import Battery from '../../pages/battery'
import Chiller from '../../pages/chiller'
import Dashboard from '../../pages/dashboard'
import ElectricalSystem from '../../pages/electrical-system'
import EquipmentList from '../../pages/equipment'
import Home from '../../pages/home'
import InspectionTemplates from '../../pages/inspection-templates'
import Inspections from '../../pages/inspections'
import LoginPage from '../../pages/login'
import MaintenancePlans from '../../pages/maintenance-plans'
import ManageAdmin from '../../pages/manage-admin'
import ManageTech from '../../pages/manage-tech'
import ManageUser from '../../pages/manage-user'
import MyAccount from '../../pages/my-account'
import MyRequest from '../../pages/my-request'
import Notifications from '../../pages/notifications'
import Reports from '../../pages/reports'
import Settings from '../../pages/settings'
import Ups from '../../pages/ups'
import WorkOrders from '../../pages/work-orders'
import ScheduleChanges from '../../pages/schedule-changes'
import ProtectedRoute from './ProtectedRoute'

/** ตาราง route ทั้งหมด: Login อยู่นอก layout, หน้าอื่นอยู่ใน Sidebar + Topbar */
export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        {/* ---- ตาม mockup ---- */}
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.ups} element={<Ups />} />
        <Route path={ROUTES.battery} element={<Battery />} />
        <Route path={ROUTES.chiller} element={<Chiller />} />
        <Route path={ROUTES.electrical} element={<ElectricalSystem />} />
        <Route path={`${ROUTES.myAccount}/:sub?`} element={<MyAccount />} />
        <Route path={ROUTES.myRequest} element={<ProtectedRoute permission="canMyRequest"><MyRequest /></ProtectedRoute>} />
        <Route path={ROUTES.manageTech} element={<ProtectedRoute permission="canManageStaff"><ManageTech /></ProtectedRoute>} />
        <Route path={ROUTES.manageUser} element={<ProtectedRoute permission="canManageStaff"><ManageUser /></ProtectedRoute>} />
        <Route path={ROUTES.manageAdmin} element={<ProtectedRoute permission="canManageAdmins"><ManageAdmin /></ProtectedRoute>} />

        {/* ---- งาน / ระบบ ---- */}
        <Route path={ROUTES.dashboard} element={<ProtectedRoute permission="canViewDashboard"><Dashboard /></ProtectedRoute>} />
        <Route path={ROUTES.workOrders} element={<WorkOrders />} />
        <Route path={ROUTES.scheduleChanges} element={<ProtectedRoute permission="canReviewSchedule"><ScheduleChanges /></ProtectedRoute>} />
        <Route path={ROUTES.reports} element={<ProtectedRoute permission="canExportReports"><Reports /></ProtectedRoute>} />
        <Route path={ROUTES.settings} element={<ProtectedRoute permission="canSettings"><Settings /></ProtectedRoute>} />
        {/* ---- ตาม architecture (ยังไม่ยืนยัน — โครงว่าง) ---- */}
        <Route path={ROUTES.equipment} element={<EquipmentList />} />
        <Route path={ROUTES.maintenancePlans} element={<MaintenancePlans />} />
        <Route path={ROUTES.inspectionTemplates} element={<InspectionTemplates />} />
        <Route path={ROUTES.inspections} element={<Inspections />} />
        <Route path={ROUTES.notifications} element={<Notifications />} />
        <Route path={ROUTES.auditLogs} element={<AuditLogs />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
