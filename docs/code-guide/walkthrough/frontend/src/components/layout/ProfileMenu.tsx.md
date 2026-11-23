# `frontend/src/components/layout/ProfileMenu.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/layout/ProfileMenu.tsx`](../../../../../../../frontend/src/components/layout/ProfileMenu.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

เมนูไอคอนคนมุมขวาบน: แสดงชื่อและบทบาท, ไปหน้า My Account, เข้าสู่ระบบบัญชีอื่น (สลับบัญชี), ออกจากระบบ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (18 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 19**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 20**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า

**บรรทัด 21**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 22**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 23**

```tsx
import { fullName, roleLabel } from '../../utils/labels'
```

ดึงตัวช่วยสร้างชื่อ-นามสกุลและคำอธิบายบทบาท

**บรรทัด 24**

```tsx
import Avatar from '../ui/Avatar'
```

ดึงรูปโปรไฟล์

**บรรทัด 25**

```tsx
import MenuItem from '../ui/MenuItem'
```

ดึงรายการเมนู

**บรรทัด 26**

```tsx
import PopupMenu from '../ui/PopupMenu'
```

ดึงเมนูเด้ง

**บรรทัด 28**

```tsx
/** เมนูมุมบนขวา: My Account / Login (สลับบัญชี) / Logout */
```

คอมเมนต์

**บรรทัด 29**

```tsx
export default function ProfileMenu() {
```

ประกาศชิ้นส่วน ProfileMenu

**บรรทัด 30**

```tsx
  const { user, logout } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ และฟังก์ชันออกจากระบบ

**บรรทัด 31**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 32**

```tsx
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
```

ปุ่มที่เปิดเมนู (null = เมนูปิด)

**บรรทัด 34–37**

```tsx
  /** ไปหน้า My Account */
  function goMyAccount() {
    navigate(ROUTES.myAccount)
  }
```

goMyAccount — ไปหน้า My Account

**บรรทัด 39–42**

```tsx
  /** สลับบัญชี */
  function switchAccount() {
    navigate(ROUTES.login)
  }
```

switchAccount — ไปหน้า Login เพื่อเข้าบัญชีอื่น

**บรรทัด 44–48**

```tsx
  /** ออกจากระบบ */
  async function handleLogout() {
    await logout()
    navigate(ROUTES.login)
  }
```

handleLogout — ออกจากระบบ (รอให้เสร็จ) แล้วไปหน้า Login

**บรรทัด 50**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 51**

```tsx
    <>
```

กลุ่มเปล่า

**บรรทัด 52–58**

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

**บรรทัด 59**

```tsx
        <Avatar user={user} size={46} />
```

รูปโปรไฟล์ขนาด 46

**บรรทัด 60**

```tsx
      </button>
```

ปิดปุ่ม

**บรรทัด 61**

```tsx
      <PopupMenu anchor={anchor} onClose={() => setAnchor(null)} className="profile-menu">
```

เมนูเด้งใต้ปุ่ม

**บรรทัด 62–65**

```tsx
        <div className="pm-head">
          <b>{fullName(user) || 'ยังไม่ได้เข้าสู่ระบบ'}</b>
          <span>{roleLabel(user)}</span>
        </div>
```

หัวเมนู: ชื่อ-นามสกุล (ถ้าไม่ได้ล็อกอิน แสดง "ยังไม่ได้เข้าสู่ระบบ") และคำอธิบายบทบาท

**บรรทัด 66**

```tsx
        <MenuItem className="tab" label="My Account" onClick={goMyAccount} />
```

รายการ My Account

**บรรทัด 67**

```tsx
        <MenuItem className="tab" label={<>Login<small> สลับบัญชี</small></>} onClick={switchAccount} />
```

รายการ Login (พร้อมคำเล็ก "สลับบัญชี")

**บรรทัด 68**

```tsx
        <MenuItem className="tab" danger label="Logout" onClick={handleLogout} />
```

รายการ Logout (สีแดง)

**บรรทัด 69–72**

```tsx
      </PopupMenu>
    </>
  )
}
```

ปิดเมนู ปิดกลุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
