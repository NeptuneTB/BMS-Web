# `frontend/src/pages/my-account/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/my-account/index.tsx`](../../../../../../../frontend/src/pages/my-account/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้า My Account: แสดงข้อมูลส่วนตัวและบทบาท ปุ่ม Edit profile และ Change password
ที่อยู่ /account = ดูข้อมูล, /account/edit = ฟอร์มแก้โปรไฟล์, /account/password = ฟอร์มเปลี่ยนรหัสผ่าน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (20 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 21**

```tsx
import { useNavigate, useParams } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า และ useParams (อ่านส่วนท้ายของที่อยู่)

**บรรทัด 22**

```tsx
import Avatar from '../../components/ui/Avatar'
```

ดึงรูปโปรไฟล์

**บรรทัด 23**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 24**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 25**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 26**

```tsx
import { roleLabel } from '../../utils/labels'
```

ดึงตัวช่วยคำอธิบายบทบาท

**บรรทัด 27**

```tsx
import ChangePasswordForm from './ChangePasswordForm'
```

ดึงฟอร์มเปลี่ยนรหัสผ่าน

**บรรทัด 28**

```tsx
import EditProfileForm from './EditProfileForm'
```

ดึงฟอร์มแก้โปรไฟล์

**บรรทัด 29**

```tsx
import AccountHead from './AccountHead'
```

ดึงหัวหน้า My Account

**บรรทัด 31–32**

```tsx
/** หน้า My Account: ข้อมูลบัญชี + Edit profile + Change password
 *  /account = ดูข้อมูล, /account/edit = แก้โปรไฟล์, /account/password = เปลี่ยนรหัสผ่าน */
```

คอมเมนต์อธิบายหน้าและที่อยู่ย่อย

**บรรทัด 33**

```tsx
export default function MyAccount() {
```

ประกาศหน้า MyAccount

**บรรทัด 34**

```tsx
  const { sub } = useParams()
```

อ่านส่วนท้ายของที่อยู่ (edit / password / ไม่มี)

**บรรทัด 35**

```tsx
  const { user: me } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่

**บรรทัด 36**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 37**

```tsx
  const back = () => navigate(ROUTES.myAccount)
```

ฟังก์ชันย่อ back: กลับหน้า /account

**บรรทัด 39–42**

```tsx
  /** เปิดฟอร์มแก้โปรไฟล์ */
  function openEditProfile() {
    navigate(ROUTES.myAccountEdit)
  }
```

openEditProfile — ไปหน้า /account/edit

**บรรทัด 44–47**

```tsx
  /** เปิดฟอร์มเปลี่ยนรหัสผ่าน */
  function openChangePassword() {
    navigate(ROUTES.myAccountPassword)
  }
```

openChangePassword — ไปหน้า /account/password

**บรรทัด 49**

```tsx
  if (sub === 'edit') return <EditProfileForm onDone={back} />
```

ถ้าที่อยู่เป็น /account/edit แสดงฟอร์มแก้โปรไฟล์ (เสร็จแล้วกลับ)

**บรรทัด 50**

```tsx
  if (sub === 'password') return <ChangePasswordForm onDone={back} />
```

ถ้าเป็น /account/password แสดงฟอร์มเปลี่ยนรหัสผ่าน

**บรรทัด 52–59**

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

**บรรทัด 61**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 62**

```tsx
    <div className="card acc">
```

การ์ดหน้า

**บรรทัด 63**

```tsx
      <AccountHead title="My Account" sub="View your personal information and manage account security." />
```

หัวหน้า "My Account"

**บรรทัด 64–69**

```tsx
      <div className="acc-row">
        <h2 className="sub-title s">Personal information</h2>
        <Button variant="blue" onClick={openEditProfile}>
          Edit profile
        </Button>
      </div>
```

แถว "Personal information" พร้อมปุ่ม Edit profile

**บรรทัด 70**

```tsx
      <div className="acc-info-wrap">
```

กล่องข้อมูล

**บรรทัด 71–78**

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

**บรรทัด 79–81**

```tsx
        <div className="avatar-big">
          <Avatar user={me} size={190} />
        </div>
```

รูปโปรไฟล์ขนาดใหญ่ 190

**บรรทัด 82**

```tsx
      </div>
```

ปิดกล่องข้อมูล

**บรรทัด 83**

```tsx
      <hr className="thin" />
```

เส้นคั่น

**บรรทัด 84–92**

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

**บรรทัด 93–95**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดหน้า
