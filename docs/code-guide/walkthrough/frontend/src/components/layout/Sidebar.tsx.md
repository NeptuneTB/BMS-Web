# `frontend/src/components/layout/Sidebar.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/layout/Sidebar.tsx`](../../../../../../../frontend/src/components/layout/Sidebar.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

เมนูซ้าย — แสดงเมนูตามสิทธิ์ของผู้ใช้ เมนูของหน้าที่เปิดอยู่จะถูกไฮไลต์

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```tsx
import { NavLink } from 'react-router-dom'
```

ดึง NavLink — ลิงก์ที่รู้ตัวว่าตรงกับหน้าปัจจุบันไหม

**บรรทัด 17**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 18**

```tsx
import { usePermission } from '../../hooks/usePermission'
```

ดึงตารางสิทธิ์

**บรรทัด 20–22**

```tsx
type SidebarProps = {
  currentRoute: string
}
```

รับค่า currentRoute (ที่อยู่ปัจจุบัน — ปัจจุบันไม่ได้ใช้แล้ว)

**บรรทัด 24**

```tsx
const navCls = ({ isActive }: { isActive: boolean }) => 'nav-item' + (isActive ? ' active' : '')
```

ฟังก์ชันย่อ navCls: สไตล์ nav-item และเพิ่ม active ถ้าเป็นหน้าปัจจุบัน

**บรรทัด 26**

```tsx
/** เมนูซ้าย: Home / UPS / Battery / Chiller / Electrical / จัดการบัญชี / My Request */
```

คอมเมนต์

**บรรทัด 27**

```tsx
export default function Sidebar({ currentRoute }: SidebarProps) {
```

ประกาศชิ้นส่วน Sidebar

**บรรทัด 28**

```tsx
  const perm = usePermission()
```

หยิบตารางสิทธิ์

**บรรทัด 29**

```tsx
  const staff = perm.canManageStaff()
```

จัดการบัญชีช่าง/ผู้ใช้ได้ไหม

**บรรทัด 30**

```tsx
  const admins = perm.canManageAdmins()
```

จัดการบัญชี Admin ได้ไหม

**บรรทัด 31**

```tsx
  void currentRoute
```

แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือนว่าไม่ได้ใช้

**บรรทัด 33**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 34**

```tsx
    <aside className="sidebar">
```

แถบเมนูซ้าย

**บรรทัด 35**

```tsx
      <div className="brand">Building management system (BMS)</div>
```

ชื่อระบบด้านบน

**บรรทัด 36**

```tsx
      <hr className="brand-line" />
```

เส้นคั่นใต้ชื่อ

**บรรทัด 37**

```tsx
      <nav className="nav" aria-label="Main">
```

เริ่มกลุ่มเมนูหลัก

**บรรทัด 38**

```tsx
        <NavLink to={ROUTES.home} end className={navCls}>Home</NavLink>
```

ลิงก์ Home (end = ไฮไลต์เฉพาะเมื่ออยู่หน้าแรกพอดี ไม่ใช่ทุกหน้าที่ขึ้นต้นด้วย /)

**บรรทัด 39–42**

```tsx
        <NavLink to={ROUTES.ups} className={navCls}>UPS</NavLink>
        <NavLink to={ROUTES.battery} className={navCls}>Battery</NavLink>
        <NavLink to={ROUTES.chiller} className={navCls}>Chiller</NavLink>
        <NavLink to={ROUTES.electrical} className={navCls}>Electrical System</NavLink>
```

ลิงก์หมวดอุปกรณ์ 4 หมวด

**บรรทัด 43**

```tsx
        {(staff || admins) && <div className="nav-sep">Admin</div>}
```

ถ้าจัดการบัญชีได้อย่างใดอย่างหนึ่ง แสดงหัวข้อคั่น "Admin"

**บรรทัด 44**

```tsx
        {staff && <NavLink to={ROUTES.manageTech} className={navCls}>จัดการบัญชีช่าง</NavLink>}
```

ลิงก์จัดการบัญชีช่าง (เฉพาะคนที่มีสิทธิ์)

**บรรทัด 45**

```tsx
        {staff && <NavLink to={ROUTES.manageUser} className={navCls}>จัดการบัญชีผู้ใช้ทั่วไป</NavLink>}
```

ลิงก์จัดการบัญชีผู้ใช้ทั่วไป (เฉพาะคนที่มีสิทธิ์)

**บรรทัด 46**

```tsx
        {admins && <NavLink to={ROUTES.manageAdmin} className={navCls}>จัดการบัญชี Admin</NavLink>}
```

ลิงก์จัดการบัญชี Admin (เฉพาะ Super Admin)

**บรรทัด 47**

```tsx
      </nav>
```

ปิดกลุ่มเมนูหลัก

**บรรทัด 48**

```tsx
      <div className="grow" />
```

ช่องว่างยืดได้ — ดันเมนูถัดไปลงไปอยู่ล่างสุด

**บรรทัด 49–53**

```tsx
      {perm.canMyRequest() && (
        <NavLink to={ROUTES.myRequest} className={(s) => navCls(s) + ' bottom'}>
          My Request
        </NavLink>
      )}
```

ถ้ามีสิทธิ์ My Request แสดงลิงก์ My Request ไว้ล่างสุด

**บรรทัด 54–56**

```tsx
    </aside>
  )
}
```

ปิดแถบเมนู ปิดการส่งคืน และปิดชิ้นส่วน
