import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../../components/layout/AppLayout'
import { ROUTES } from '../../config/routes'
import Battery from '../../pages/battery'
import Chiller from '../../pages/chiller'
import Dashboard from '../../pages/dashboard'
import ElectricalSystem from '../../pages/electrical-system'
import Home from '../../pages/home'
import LoginPage from '../../pages/login'
import Manual from '../../pages/manual'
import ManageAdmin from '../../pages/manage-admin'
import ManageTech from '../../pages/manage-tech'
import ManageUser from '../../pages/manage-user'
import MyAccount from '../../pages/my-account'
import MyRequest from '../../pages/my-request'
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

        <Route path={ROUTES.dashboard} element={<ProtectedRoute permission="canViewDashboard"><Dashboard /></ProtectedRoute>} />
        <Route path={ROUTES.manual} element={<Manual />} />
        <Route path={ROUTES.workOrders} element={<WorkOrders />} />
        <Route path={ROUTES.scheduleChanges} element={<ProtectedRoute permission="canReviewSchedule"><ScheduleChanges /></ProtectedRoute>} />
        <Route path={ROUTES.reports} element={<ProtectedRoute permission="canExportReports"><Reports /></ProtectedRoute>} />
        <Route path={ROUTES.settings} element={<ProtectedRoute permission="canSettings"><Settings /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
