# `frontend/src/app/router/routes.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/app/router/`](README.md) · ไฟล์จริง: [`frontend/src/app/router/routes.tsx`](../../../../../../frontend/src/app/router/routes.tsx)

## ไฟล์นี้ทำอะไร

ตารางเส้นทาง: บอกว่าที่อยู่ (URL) แต่ละอันแสดงหน้าไหน
หน้า Login อยู่เดี่ยว ๆ ส่วนหน้าอื่นทั้งหมดอยู่ใน "โครงหน้า" (เมนูซ้าย + แถบบน) และมี "ยาม" (ProtectedRoute) เฝ้า

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](ProtectedRoute.tsx.md)
- [`frontend/src/components/layout/AppLayout.tsx`](../../components/layout/AppLayout.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/pages/audit-logs/index.tsx`](../../pages/audit-logs/index.tsx.md)
- [`frontend/src/pages/battery/index.tsx`](../../pages/battery/index.tsx.md)
- [`frontend/src/pages/chiller/index.tsx`](../../pages/chiller/index.tsx.md)
- [`frontend/src/pages/dashboard/index.tsx`](../../pages/dashboard/index.tsx.md)
- [`frontend/src/pages/electrical-system/index.tsx`](../../pages/electrical-system/index.tsx.md)
- [`frontend/src/pages/equipment/index.tsx`](../../pages/equipment/index.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../../pages/home/index.tsx.md)
- [`frontend/src/pages/inspection-templates/index.tsx`](../../pages/inspection-templates/index.tsx.md)
- [`frontend/src/pages/inspections/index.tsx`](../../pages/inspections/index.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../../pages/login/index.tsx.md)
- [`frontend/src/pages/maintenance-plans/index.tsx`](../../pages/maintenance-plans/index.tsx.md)
- [`frontend/src/pages/manage-admin/index.tsx`](../../pages/manage-admin/index.tsx.md)
- [`frontend/src/pages/manage-tech/index.tsx`](../../pages/manage-tech/index.tsx.md)
- [`frontend/src/pages/manage-user/index.tsx`](../../pages/manage-user/index.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../../pages/my-account/index.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)
- [`frontend/src/pages/notifications/index.tsx`](../../pages/notifications/index.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../../pages/reports/index.tsx.md)
- [`frontend/src/pages/settings/index.tsx`](../../pages/settings/index.tsx.md)
- [`frontend/src/pages/ups/index.tsx`](../../pages/ups/index.tsx.md)
- [`frontend/src/pages/work-orders/index.tsx`](../../pages/work-orders/index.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/App.tsx`](../../App.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { Navigate, Route, Routes } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า 3 ตัว: Routes (กล่องรวมเส้นทาง), Route (เส้นทาง 1 เส้น), Navigate (สั่งย้ายไปหน้าอื่น)

**บรรทัด 2**

```tsx
import AppLayout from '../../components/layout/AppLayout'
```

ดึงโครงหน้า (เมนูซ้าย + แถบบน) มาใช้

**บรรทัด 3**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของทุกหน้า (config/routes.ts)

**บรรทัด 4–24**

```tsx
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
```

ดึงทุกหน้ามาใช้ หนึ่งบรรทัดต่อหนึ่งหน้า (ชื่อซ้ายมือคือชื่อที่ใช้ในไฟล์นี้ ทางขวาคือโฟลเดอร์ของหน้านั้นใน pages/)

**บรรทัด 25**

```tsx
import ProtectedRoute from './ProtectedRoute'
```

ดึง "ยามเฝ้าหน้า" ที่ตรวจการล็อกอินและสิทธิ์

**บรรทัด 27**

```tsx
/** ตาราง route ทั้งหมด: Login อยู่นอก layout, หน้าอื่นอยู่ใน Sidebar + Topbar */
```

คอมเมนต์อธิบายไฟล์

**บรรทัด 28**

```tsx
export function AppRoutes() {
```

ประกาศชิ้นส่วน AppRoutes และส่งออกให้ App.tsx ใช้

**บรรทัด 29**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 30**

```tsx
    <Routes>
```

เริ่มกล่องรวมเส้นทาง — ระบบจะดูที่อยู่ปัจจุบันแล้วเลือกเส้นทางที่ตรงกัน

**บรรทัด 31**

```tsx
      <Route path={ROUTES.login} element={<LoginPage />} />
```

เส้นทาง /login แสดงหน้า Login (อยู่นอกโครงหน้า จึงไม่มีเมนูซ้าย)

**บรรทัด 33–39**

```tsx
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
```

เส้นทาง "แม่" ที่ไม่มีที่อยู่ของตัวเอง ใช้ครอบหน้าลูกทั้งหมดด้านล่าง: ทุกหน้าลูกจะผ่านยาม (ProtectedRoute) ก่อน
แล้วแสดงอยู่ในโครงหน้า (AppLayout) ที่มีเมนูซ้ายและแถบบน

**บรรทัด 40**

```tsx
        {/* ---- ตาม mockup ---- */}
```

คอมเมนต์: กลุ่มหน้าตาม mockup

**บรรทัด 41**

```tsx
        <Route path={ROUTES.home} element={<Home />} />
```

/ แสดงหน้า Home

**บรรทัด 42–45**

```tsx
        <Route path={ROUTES.ups} element={<Ups />} />
        <Route path={ROUTES.battery} element={<Battery />} />
        <Route path={ROUTES.chiller} element={<Chiller />} />
        <Route path={ROUTES.electrical} element={<ElectricalSystem />} />
```

/ups /battery /chiller /electrical แสดงหน้าหมวดอุปกรณ์แต่ละหมวด

**บรรทัด 46**

```tsx
        <Route path={`${ROUTES.myAccount}/:sub?`} element={<MyAccount />} />
```

/account แสดงหน้า My Account — :sub? คือส่วนท้ายที่มีหรือไม่มีก็ได้ (เช่น /account/edit, /account/password)

**บรรทัด 47**

```tsx
        <Route path={ROUTES.myRequest} element={<ProtectedRoute permission="canMyRequest"><MyRequest /></ProtectedRoute>} />
```

/my-request แสดงหน้า My Request แต่มียามอีกชั้นที่ตรวจสิทธิ์ canMyRequest (ใครไม่มีสิทธิ์จะถูกพากลับหน้าแรก)

**บรรทัด 48–49**

```tsx
        <Route path={ROUTES.manageTech} element={<ProtectedRoute permission="canManageStaff"><ManageTech /></ProtectedRoute>} />
        <Route path={ROUTES.manageUser} element={<ProtectedRoute permission="canManageStaff"><ManageUser /></ProtectedRoute>} />
```

หน้าจัดการบัญชีช่างและผู้ใช้ทั่วไป ต้องมีสิทธิ์ canManageStaff (Admin / Super Admin)

**บรรทัด 50**

```tsx
        <Route path={ROUTES.manageAdmin} element={<ProtectedRoute permission="canManageAdmins"><ManageAdmin /></ProtectedRoute>} />
```

หน้าจัดการบัญชี Admin ต้องมีสิทธิ์ canManageAdmins (Super Admin เท่านั้น)

**บรรทัด 52**

```tsx
        {/* ---- ตาม architecture (ยังเป็นโครง) ---- */}
```

คอมเมนต์: กลุ่มหน้าตาม architecture ที่ยังเป็นโครงว่าง

**บรรทัด 53–62**

```tsx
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
```

เส้นทางของหน้าที่ยังไม่ได้ทำ (Dashboard, อุปกรณ์, แผน, แม่แบบ, รอบตรวจ, งานซ่อม, รายงาน, แจ้งเตือน, บันทึกการใช้งาน, ค่าตั้ง) เปิดได้แต่ยังเป็นหน้าว่าง

**บรรทัด 63**

```tsx
      </Route>
```

ปิดเส้นทางแม่

**บรรทัด 65**

```tsx
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
```

ที่อยู่อื่นที่ไม่ตรงกับเส้นทางใดเลย (*) ให้พากลับหน้าแรก (replace = ไม่เก็บที่อยู่ผิดไว้ในประวัติ กดย้อนกลับแล้วไม่วนกลับมา)

**บรรทัด 66**

```tsx
    </Routes>
```

ปิดกล่องรวมเส้นทาง

**บรรทัด 67–68**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
