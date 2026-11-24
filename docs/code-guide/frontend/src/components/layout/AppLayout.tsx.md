# `frontend/src/components/layout/AppLayout.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/AppLayout.tsx`](../../../../../../frontend/src/components/layout/AppLayout.tsx)

## ไฟล์นี้ทำอะไร

โครงหน้าหลักของทุกหน้า (ยกเว้น Login): เมนูซ้าย + แถบบน + พื้นที่เนื้อหา และตั้งชื่อแท็บเบราว์เซอร์ตามหน้า

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/layout/Sidebar.tsx`](Sidebar.tsx.md)
- [`frontend/src/components/layout/Topbar.tsx`](Topbar.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useEffect, useState } from 'react'
```

ดึง useEffect (ทำหลังวาด) และ useState (เก็บค่า)

**บรรทัด 2**

```tsx
import { Outlet, useLocation } from 'react-router-dom'
```

ดึง Outlet (จุดที่หน้าลูกจะแสดง) และ useLocation (อ่านที่อยู่ปัจจุบัน)

**บรรทัด 3**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 4**

```tsx
import { catLabel } from '../../utils/labels'
```

ดึงตัวช่วยหาชื่อหมวด

**บรรทัด 5**

```tsx
import Sidebar from './Sidebar'
```

ดึงเมนูซ้าย

**บรรทัด 6**

```tsx
import Topbar from './Topbar'
```

ดึงแถบบน

**บรรทัด 8–12**

```tsx
const TITLES: Record<string, string> = {
  [ROUTES.home]: 'Home',
  [ROUTES.myRequest]: 'My Request',
  [ROUTES.myAccount]: 'My Account',
}
```

ชื่อแท็บของบางหน้า: หน้าแรก = Home, My Request, My Account

**บรรทัด 14–16**

```tsx
type AppLayoutProps = {
  children?: React.ReactNode
}
```

รับค่า children (ไม่บังคับ)

**บรรทัด 18**

```tsx
/** โครงหน้า: Sidebar + Topbar + เนื้อหา (หน้าในเส้นทางย่อยแสดงที่ <Outlet />) */
```

คอมเมนต์

**บรรทัด 19**

```tsx
export default function AppLayout({ children }: AppLayoutProps) {
```

ประกาศชิ้นส่วน AppLayout

**บรรทัด 20**

```tsx
  const { pathname } = useLocation()
```

อ่านที่อยู่ปัจจุบัน (เช่น /ups)

**บรรทัด 21**

```tsx
  // มือถือ: เปิด/ปิด Sidebar — จำ path ตอนเปิดไว้ เปลี่ยนหน้าแล้วจึงปิดเอง
```

คอมเมนต์อธิบายการเปิด/ปิดเมนูบนมือถือ

**บรรทัด 22**

```tsx
  const [navOpenAt, setNavOpenAt] = useState<string | null>(null)
```

จำว่าเปิดเมนูไว้ตอนอยู่หน้าไหน (null = ปิด)

**บรรทัด 23**

```tsx
  const navOpen = navOpenAt === pathname
```

เมนูเปิดอยู่ถ้าหน้าที่จำไว้ตรงกับหน้าปัจจุบัน — พอเปลี่ยนหน้า ค่าจะไม่ตรง เมนูจึงปิดเองโดยอัตโนมัติ

**บรรทัด 24**

```tsx
  const section = '/' + (pathname.split('/')[1] ?? '')
```

ส่วนแรกของที่อยู่ (เช่น /account/edit → /account) ใช้หาชื่อหน้า

**บรรทัด 26–28**

```tsx
  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen)
  }, [navOpen])
```

ทุกครั้งที่เปิด/ปิดเมนู ใส่หรือเอาสไตล์ nav-open ออกจากทั้งหน้า (CSS จะเลื่อนเมนูเข้า-ออก)

**บรรทัด 30**

```tsx
  useEffect(() => {
```

ทุกครั้งที่เปลี่ยนส่วนของหน้า...

**บรรทัด 31**

```tsx
    const title = TITLES[section] ?? (section.startsWith('/manage') ? 'จัดการบัญชี' : catLabel(section.slice(1)))
```

หาชื่อหน้า: ถ้ามีในรายการด้านบนใช้ชื่อนั้น / ถ้าเป็นหน้าจัดการบัญชีใช้ "จัดการบัญชี" / ไม่งั้นใช้ชื่อหมวด (เช่น UPS)

**บรรทัด 32**

```tsx
    document.title = `${title} · BMS`
```

ตั้งชื่อแท็บเบราว์เซอร์ เช่น "UPS · BMS"

**บรรทัด 33**

```tsx
  }, [section])
```

ปิด

**บรรทัด 35**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 36**

```tsx
    <div className="shell">
```

กล่องนอกสุดของทั้งหน้า

**บรรทัด 37**

```tsx
      <Sidebar currentRoute={pathname} />
```

เมนูซ้าย

**บรรทัด 38**

```tsx
      <div className="main">
```

กล่องฝั่งขวา (แถบบน + เนื้อหา)

**บรรทัด 39**

```tsx
        <Topbar onMenu={() => setNavOpenAt(navOpen ? null : pathname)} />
```

แถบบน — เมื่อกดปุ่มเมนู ถ้าเปิดอยู่ให้ปิด ถ้าปิดอยู่ให้จำหน้านี้ไว้ (= เปิด)

**บรรทัด 40**

```tsx
        <main id="view" className="view">
```

พื้นที่เนื้อหาหลัก

**บรรทัด 41**

```tsx
          {children ?? <Outlet />}
```

แสดง children ถ้ามี ไม่งั้นแสดงหน้าตามที่อยู่ปัจจุบัน (Outlet — หน้าที่ routes.tsx เลือก)

**บรรทัด 42–46**

```tsx
        </main>
      </div>
    </div>
  )
}
```

ปิดกล่องต่าง ๆ ปิดการส่งคืน และปิดชิ้นส่วน
