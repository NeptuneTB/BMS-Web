# `frontend/src/app/router/routes.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/app/router/`](README.md) · ไฟล์จริง: [`frontend/src/app/router/routes.tsx`](../../../../../../frontend/src/app/router/routes.tsx) · 57 บรรทัด

## ไฟล์นี้ทำอะไร

ตาราง URL → หน้า: หน้า Login อยู่นอกโครง ส่วนหน้าอื่นอยู่ในโครงเมนูซ้าย + แถบบน และกำหนดสิทธิ์ที่ต้องมีของแต่ละหน้า

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/layout/AppLayout.tsx`](../../components/layout/AppLayout.tsx.md) — `AppLayout`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `ROUTES`
- [`frontend/src/pages/battery/index.tsx`](../../pages/battery/index.tsx.md) — `Battery`
- [`frontend/src/pages/chiller/index.tsx`](../../pages/chiller/index.tsx.md) — `Chiller`
- [`frontend/src/pages/dashboard/index.tsx`](../../pages/dashboard/index.tsx.md) — `Dashboard`
- [`frontend/src/pages/electrical-system/index.tsx`](../../pages/electrical-system/index.tsx.md) — `ElectricalSystem`
- [`frontend/src/pages/home/index.tsx`](../../pages/home/index.tsx.md) — `Home`
- [`frontend/src/pages/login/index.tsx`](../../pages/login/index.tsx.md) — `LoginPage`
- [`frontend/src/pages/manage-admin/index.tsx`](../../pages/manage-admin/index.tsx.md) — `ManageAdmin`
- [`frontend/src/pages/manage-tech/index.tsx`](../../pages/manage-tech/index.tsx.md) — `ManageTech`
- [`frontend/src/pages/manage-user/index.tsx`](../../pages/manage-user/index.tsx.md) — `ManageUser`
- [`frontend/src/pages/my-account/index.tsx`](../../pages/my-account/index.tsx.md) — `MyAccount`
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md) — `MyRequest`
- [`frontend/src/pages/reports/index.tsx`](../../pages/reports/index.tsx.md) — `Reports`
- [`frontend/src/pages/settings/index.tsx`](../../pages/settings/index.tsx.md) — `Settings`
- [`frontend/src/pages/ups/index.tsx`](../../pages/ups/index.tsx.md) — `Ups`
- [`frontend/src/pages/work-orders/index.tsx`](../../pages/work-orders/index.tsx.md) — `WorkOrders`
- [`frontend/src/pages/schedule-changes/index.tsx`](../../pages/schedule-changes/index.tsx.md) — `ScheduleChanges`
- [`frontend/src/app/router/ProtectedRoute.tsx`](ProtectedRoute.tsx.md) — `ProtectedRoute`

**ใช้ไลบรารีภายนอก:** `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/App.tsx`](../../App.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AppRoutes`

Component (หน้าจอ / ชิ้นส่วน) · export · [บรรทัด 23](../../../../../../frontend/src/app/router/routes.tsx#L23)

```tsx
export function AppRoutes()
```

ตาราง route ทั้งหมด: Login อยู่นอก layout, หน้าอื่นอยู่ใน Sidebar + Topbar
