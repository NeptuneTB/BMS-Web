/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตารางเส้นทาง: จับคู่ที่อยู่ (URL) กับหน้าที่จะแสดง เช่น /ups แสดงหน้า UPS
 *   หน้าที่ต้องล็อกอินจะถูกครอบด้วย ProtectedRoute และทุกหน้า (ยกเว้น Login) แสดงอยู่ในโครงเมนูซ้าย +
 *   แถบบน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - app/router/ProtectedRoute.tsx
 *   - components/layout/AppLayout.tsx
 *   - config/routes.ts
 *   - pages/audit-logs/index.tsx
 *   - pages/battery/index.tsx
 *   - pages/chiller/index.tsx
 *   - pages/dashboard/index.tsx
 *   - pages/electrical-system/index.tsx
 *   - pages/equipment/index.tsx
 *   - pages/home/index.tsx
 *   - pages/inspection-templates/index.tsx
 *   - pages/inspections/index.tsx
 *   - …และอีก 12 ไฟล์ (ดู docs/code-guide/file-map.md)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - App.tsx
 * ── จบคู่มือไฟล์ ──
 */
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

        {/* ---- ตาม architecture (ยังเป็นโครง) ---- */}
        <Route path={ROUTES.dashboard} element={<Dashboard />} />
        <Route path={ROUTES.equipment} element={<EquipmentList />} />
        <Route path={ROUTES.maintenancePlans} element={<MaintenancePlans />} />
        <Route path={ROUTES.inspectionTemplates} element={<InspectionTemplates />} />
        <Route path={ROUTES.inspections} element={<Inspections />} />
        <Route path={ROUTES.workOrders} element={<WorkOrders />} />
        <Route path={ROUTES.reports} element={<Reports />} />
        <Route path={ROUTES.notifications} element={<Notifications />} />
        <Route path={ROUTES.auditLogs} element={<AuditLogs />} />
        <Route path={ROUTES.settings} element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
