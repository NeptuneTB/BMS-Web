# `frontend/src/config/routes.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/config/`](README.md) · ไฟล์จริง: [`frontend/src/config/routes.ts`](../../../../../frontend/src/config/routes.ts)

## ไฟล์นี้ทำอะไร

รายชื่อที่อยู่ (URL) ของทุกหน้า และฟังก์ชันสร้างที่อยู่ของแผงรายละเอียดอุปกรณ์
ทุกไฟล์อ้างที่อยู่จากที่นี่ (เช่น ROUTES.home) ถ้าจะเปลี่ยน URL แก้ที่นี่ที่เดียว

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/types/device.ts`](../types/device.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/app/router/routes.tsx`](../app/router/routes.tsx.md)
- [`frontend/src/components/layout/AppLayout.tsx`](../components/layout/AppLayout.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../components/layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../components/layout/ProfileMenu.tsx.md)
- [`frontend/src/components/layout/Sidebar.tsx`](../components/layout/Sidebar.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../pages/home/index.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../pages/login/index.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../pages/my-account/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { DeviceCategory } from '../types/device'
```

ดึงชนิดข้อมูล "หมวดอุปกรณ์" (ups / battery / chiller / electrical) มาใช้ในฟังก์ชันด้านล่าง

**บรรทัด 3**

```ts
/** path ของทุกหน้า */
```

คอมเมนต์

**บรรทัด 4**

```ts
export const ROUTES = {
```

สร้างรายการ ROUTES และส่งออก

**บรรทัด 5**

```ts
  // ---- ตาม mockup ----
```

คอมเมนต์: กลุ่มหน้าที่ทำตาม mockup (ใช้งานได้แล้ว)

**บรรทัด 6**

```ts
  login: '/login',
```

หน้าเข้าสู่ระบบ

**บรรทัด 7**

```ts
  home: '/',
```

หน้าแรก (/ = หน้าหลักของเว็บ)

**บรรทัด 8–11**

```ts
  ups: '/ups',
  battery: '/battery',
  chiller: '/chiller',
  electrical: '/electrical',
```

หน้าหมวดอุปกรณ์ 4 หมวด

**บรรทัด 12**

```ts
  myRequest: '/my-request',
```

หน้า My Request

**บรรทัด 13–15**

```ts
  myAccount: '/account',
  myAccountEdit: '/account/edit',
  myAccountPassword: '/account/password',
```

หน้า My Account และหน้าย่อยแก้โปรไฟล์ / เปลี่ยนรหัสผ่าน

**บรรทัด 16–18**

```ts
  manageTech: '/manage/tech',
  manageUser: '/manage/user',
  manageAdmin: '/manage/admin',
```

หน้าจัดการบัญชีช่าง / ผู้ใช้ทั่วไป / Admin

**บรรทัด 19**

```ts
  // ---- ตาม architecture ----
```

คอมเมนต์: กลุ่มหน้าตาม architecture (ส่วนใหญ่ยังเป็นโครงว่าง)

**บรรทัด 20–29**

```ts
  dashboard: '/dashboard',
  equipment: '/equipment',
  maintenancePlans: '/maintenance-plans',
  inspectionTemplates: '/inspection-templates',
  inspections: '/inspections',
  workOrders: '/work-orders',
  reports: '/reports',
  notifications: '/notifications',
  auditLogs: '/audit-logs',
  settings: '/settings',
```

หน้า Dashboard, ทะเบียนอุปกรณ์, แผนบำรุงรักษา, แม่แบบ checklist, รอบตรวจ, งานซ่อม, รายงาน, แจ้งเตือน, บันทึกการใช้งาน, ค่าตั้งระบบ

**บรรทัด 30**

```ts
} as const
```

ปิดรายการ — "as const" บอกว่าค่าพวกนี้ตายตัว ห้ามแก้ระหว่างทำงาน

**บรรทัด 32**

```ts
export type RouteKey = keyof typeof ROUTES
```

สร้างชนิดข้อมูล RouteKey = ชื่อหน้าที่มีในรายการ (login, home, ...) ใช้กันพิมพ์ชื่อหน้าผิด

**บรรทัด 34**

```ts
/** path หน้าหมวดอุปกรณ์ + เปิดแผงรายละเอียดของอุปกรณ์/รายการ (?device=&record=) */
```

คอมเมนต์อธิบายฟังก์ชันถัดไป

**บรรทัด 35**

```ts
export function devicePath(cat: DeviceCategory, deviceId?: string, recordId?: string) {
```

ฟังก์ชัน devicePath: สร้างที่อยู่ของหน้าหมวด + อุปกรณ์/รายการที่จะเปิดในแผงขวา (deviceId, recordId ไม่ใส่ก็ได้)

**บรรทัด 36**

```ts
  const q = new URLSearchParams()
```

เตรียมส่วนต่อท้าย URL (query string เช่น ?device=ups-1)

**บรรทัด 37**

```ts
  if (deviceId) q.set('device', deviceId)
```

ถ้ามีรหัสอุปกรณ์ ใส่ device=รหัส

**บรรทัด 38**

```ts
  if (recordId) q.set('record', recordId)
```

ถ้ามีรหัสรายการ ใส่ record=รหัส

**บรรทัด 39**

```ts
  const s = q.toString()
```

แปลงเป็นข้อความ เช่น "device=ups-1&record=R001"

**บรรทัด 40**

```ts
  return `/${cat}${s ? `?${s}` : ''}`
```

ส่งคืนที่อยู่เต็ม เช่น /ups?device=ups-1 (ถ้าไม่มีส่วนต่อท้ายจะได้แค่ /ups)

**บรรทัด 41**

```ts
}
```

ปิดฟังก์ชัน
