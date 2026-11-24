# `frontend/src/components/layout/ProfileMenu.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/ProfileMenu.tsx`](../../../../../../frontend/src/components/layout/ProfileMenu.tsx)

## ไฟล์นี้ทำอะไร

เมนูไอคอนคนมุมขวาบน: แสดงชื่อและบทบาท, ไปหน้า My Account, เข้าสู่ระบบบัญชีอื่น (สลับบัญชี), ออกจากระบบ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Avatar.tsx`](../ui/Avatar.tsx.md)
- [`frontend/src/components/ui/MenuItem.tsx`](../ui/MenuItem.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../ui/PopupMenu.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/Topbar.tsx`](Topbar.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า

**บรรทัด 3**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 4**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 5**

```tsx
import { fullName, roleLabel } from '../../utils/labels'
```

ดึงตัวช่วยสร้างชื่อ-นามสกุลและคำอธิบายบทบาท

**บรรทัด 6**

```tsx
import Avatar from '../ui/Avatar'
```

ดึงรูปโปรไฟล์

**บรรทัด 7**

```tsx
import MenuItem from '../ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 8**

```tsx
import PopupMenu from '../ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 10**

```tsx
/** เมนูมุมบนขวา: My Account / Login (สลับบัญชี) / Logout */
```

คอมเมนต์

**บรรทัด 11**

```tsx
export default function ProfileMenu() {
```

ประกาศชิ้นส่วน ProfileMenu

**บรรทัด 12**

```tsx
  const { user, logout } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ และฟังก์ชันออกจากระบบ

**บรรทัด 13**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 14**

```tsx
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
```

ปุ่มที่เปิดเมนู (null = เมนูปิด)

**บรรทัด 16–19**

```tsx
  /** ไปหน้า My Account */
  function goMyAccount() {
    navigate(ROUTES.myAccount)
  }
```

goMyAccount — ไปหน้า My Account

**บรรทัด 21–24**

```tsx
  /** สลับบัญชี */
  function switchAccount() {
    navigate(ROUTES.login)
  }
```

switchAccount — ไปหน้า Login เพื่อเข้าบัญชีอื่น

**บรรทัด 26–30**

```tsx
  /** ออกจากระบบ */
  async function handleLogout() {
    await logout()
    navigate(ROUTES.login)
  }
```

handleLogout — ออกจากระบบ (รอให้เสร็จ) แล้วไปหน้า Login

**บรรทัด 32**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 33**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 34–40**

```tsx
      <button
        className="tb-btn profile"
        type="button"
        aria-label="Profile"
        title={fullName(user)}
        onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}
      >
```

ปุ่มรูปโปรไฟล์: เอาเมาส์ชี้แล้วเห็นชื่อ กดแล้วเปิด/ปิดเมนู

**บรรทัด 41**

```tsx
        <Avatar user={user} size={46} />
```

รูปโปรไฟล์ขนาด 46

**บรรทัด 42**

```tsx
      </button>
```

ปิดปุ่ม

**บรรทัด 43**

```tsx
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="profile-menu">
```

เมนูเด้งใต้ปุ่ม

**บรรทัด 44–47**

```tsx
        <div className="pm-head">
          <b>{fullName(user) || 'ยังไม่ได้เข้าสู่ระบบ'}</b>
          <span>{roleLabel(user)}</span>
        </div>
```

หัวเมนู: ชื่อ-นามสกุล (ถ้าไม่ได้ล็อกอิน แสดง "ยังไม่ได้เข้าสู่ระบบ") และคำอธิบายบทบาท

**บรรทัด 48**

```tsx
        <MenuItem className="tab" label="My Account" onClick={goMyAccount} />
```

รายการ My Account

**บรรทัด 49**

```tsx
        <MenuItem className="tab" label={<>Login<small> สลับบัญชี</small></>} onClick={switchAccount} />
```

รายการ Login (พร้อมคำเล็ก "สลับบัญชี")

**บรรทัด 50**

```tsx
        <MenuItem className="tab" danger label="Logout" onClick={handleLogout} />
```

รายการ Logout (สีแดง)

**บรรทัด 51–54**

```tsx
      </PopupMenu>
    </>
  )
}
```

ปิดเมนู ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
