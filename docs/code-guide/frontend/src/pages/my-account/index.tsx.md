# `frontend/src/pages/my-account/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-account/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-account/index.tsx`](../../../../../../frontend/src/pages/my-account/index.tsx)

## ไฟล์นี้ทำอะไร

หน้า My Account: แสดงข้อมูลส่วนตัวและบทบาท ปุ่ม Edit profile และ Change password
ที่อยู่ /account = ดูข้อมูล, /account/edit = ฟอร์มแก้โปรไฟล์, /account/password = ฟอร์มเปลี่ยนรหัสผ่าน

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Avatar.tsx`](../../components/ui/Avatar.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/pages/my-account/AccountHead.tsx`](AccountHead.tsx.md)
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](EditProfileForm.tsx.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useNavigate, useParams } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า และ useParams (อ่านส่วนท้ายของที่อยู่)

**บรรทัด 2**

```tsx
import Avatar from '../../components/ui/Avatar'
```

ดึงรูปโปรไฟล์

**บรรทัด 3**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 4**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 5**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 6**

```tsx
import { roleLabel } from '../../utils/labels'
```

ดึงตัวช่วยคำอธิบายบทบาท

**บรรทัด 7**

```tsx
import ChangePasswordForm from './ChangePasswordForm'
```

ดึงฟอร์มเปลี่ยนรหัสผ่าน

**บรรทัด 8**

```tsx
import EditProfileForm from './EditProfileForm'
```

ดึงฟอร์มแก้โปรไฟล์

**บรรทัด 9**

```tsx
import AccountHead from './AccountHead'
```

ดึงหัวหน้า My Account

**บรรทัด 11–12**

```tsx
/** หน้า My Account: ข้อมูลบัญชี + Edit profile + Change password
 *  /account = ดูข้อมูล, /account/edit = แก้โปรไฟล์, /account/password = เปลี่ยนรหัสผ่าน */
```

คอมเมนต์อธิบายหน้าและที่อยู่ย่อย

**บรรทัด 13**

```tsx
export default function MyAccount() {
```

ประกาศหน้า MyAccount

**บรรทัด 14**

```tsx
  const { sub } = useParams()
```

อ่านส่วนท้ายของที่อยู่ (edit / password / ไม่มี)

**บรรทัด 15**

```tsx
  const { user: me } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่

**บรรทัด 16**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 17**

```tsx
  const back = () => navigate(ROUTES.myAccount)
```

ฟังก์ชันย่อ back: กลับหน้า /account

**บรรทัด 19–22**

```tsx
  /** เปิดฟอร์มแก้โปรไฟล์ */
  function openEditProfile() {
    navigate(ROUTES.myAccountEdit)
  }
```

openEditProfile — ไปหน้า /account/edit

**บรรทัด 24–27**

```tsx
  /** เปิดฟอร์มเปลี่ยนรหัสผ่าน */
  function openChangePassword() {
    navigate(ROUTES.myAccountPassword)
  }
```

openChangePassword — ไปหน้า /account/password

**บรรทัด 29**

```tsx
  if (sub === 'edit') return <EditProfileForm onDone={back} />
```

ถ้าที่อยู่เป็น /account/edit แสดงฟอร์มแก้โปรไฟล์ (เสร็จแล้วกลับ)

**บรรทัด 30**

```tsx
  if (sub === 'password') return <ChangePasswordForm onDone={back} />
```

ถ้าเป็น /account/password แสดงฟอร์มเปลี่ยนรหัสผ่าน

**บรรทัด 32–39**

```tsx
  const fields: [string, string | undefined][] = [
    ['First name', me?.firstName],
    ['Last name', me?.lastName],
    ['Employee ID', me?.empId],
    ['Job title', me?.jobTitle],
    ['Username', me?.username],
    ['Role', roleLabel(me)],
  ]
```

รายการข้อมูลที่แสดง (ชื่อหัวข้อ, ค่า): ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง Username บทบาท

**บรรทัด 41**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 42**

```tsx
    <div className="card acc">
```

การ์ดหน้า

**บรรทัด 43**

```tsx
      <AccountHead title="My Account" sub="View your personal information and manage account security." />
```

หัวหน้า "My Account"

**บรรทัด 44–49**

```tsx
      <div className="acc-row">
        <h2 className="sub-title s">Personal information</h2>
        <Button variant="blue" onClick={openEditProfile}>
          Edit profile
        </Button>
      </div>
```

แถว "Personal information" พร้อมปุ่ม Edit profile

**บรรทัด 50**

```tsx
      <div className="acc-info-wrap">
```

กล่องข้อมูล

**บรรทัด 51–58**

```tsx
        <div className="info-grid">
          {fields.map(([l, v]) => (
            <div key={l} className="info">
              <div className="info-l">{l}</div>
              <div className="info-v">{v || '—'}</div>
            </div>
          ))}
        </div>
```

ตารางข้อมูล: วนแต่ละรายการ แสดงชื่อหัวข้อและค่า (ไม่มีค่าแสดง —)

**บรรทัด 59–61**

```tsx
        <div className="avatar-big">
          <Avatar user={me} size={190} />
        </div>
```

รูปโปรไฟล์ขนาดใหญ่ 190

**บรรทัด 62**

```tsx
      </div>
```

ปิดกล่องข้อมูล

**บรรทัด 63**

```tsx
      <hr className="thin" />
```

เส้นคั่น

**บรรทัด 64–72**

```tsx
      <div className="acc-row">
        <div>
          <h2 className="sub-title s">Security</h2>
          <p className="hint">Manage the password used to sign in to your account.</p>
        </div>
        <Button variant="blue" onClick={openChangePassword}>
          Change password
        </Button>
      </div>
```

แถว "Security" คำอธิบาย และปุ่ม Change password

**บรรทัด 73–75**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
