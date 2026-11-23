# `frontend/src/pages/my-account/ChangePasswordForm.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../../../../../../../frontend/src/pages/my-account/ChangePasswordForm.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ฟอร์มเปลี่ยนรหัสผ่าน: รหัสเดิม, รหัสใหม่, ยืนยันรหัสใหม่ — ตรวจว่ากรอกครบ ตรงกัน และไม่ซ้ำรหัสเดิม

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 18**

```tsx
import { changePassword } from '../../api/profile.api'
```

ดึงฟังก์ชันเปลี่ยนรหัสผ่าน

**บรรทัด 19**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 20**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 21**

```tsx
import AccountHead from './AccountHead'
```

ดึงหัวหน้า

**บรรทัด 23–25**

```tsx
type ChangePasswordFormProps = {
  onDone: () => void
}
```

รับค่า onDone

**บรรทัด 27**

```tsx
/** ฟอร์ม Change password */
```

คอมเมนต์

**บรรทัด 28**

```tsx
export default function ChangePasswordForm({ onDone }: ChangePasswordFormProps) {
```

ประกาศชิ้นส่วน ChangePasswordForm

**บรรทัด 29**

```tsx
  const [cur, setCur] = useState('')
```

รหัสผ่านเดิม

**บรรทัด 30**

```tsx
  const [n1, setN1] = useState('')
```

รหัสผ่านใหม่

**บรรทัด 31**

```tsx
  const [n2, setN2] = useState('')
```

ยืนยันรหัสผ่านใหม่

**บรรทัด 32**

```tsx
  const [err, setErr] = useState('')
```

ข้อความผิดพลาด

**บรรทัด 34**

```tsx
  /** บันทึก */
```

คอมเมนต์

**บรรทัด 35**

```tsx
  async function handleSubmit() {
```

ฟังก์ชัน handleSubmit (กด Update password)

**บรรทัด 36**

```tsx
    setErr('')
```

ล้างข้อความผิดพลาดเดิม

**บรรทัด 37**

```tsx
    if (!cur || !n1 || !n2) return setErr('กรุณากรอกข้อมูลให้ครบทุกช่อง')
```

กรอกไม่ครบ → "กรุณากรอกข้อมูลให้ครบทุกช่อง"

**บรรทัด 38**

```tsx
    if (n1 !== n2) return setErr('รหัสผ่านใหม่และช่องยืนยันไม่ตรงกัน')
```

รหัสใหม่กับช่องยืนยันไม่ตรงกัน → แจ้ง

**บรรทัด 39**

```tsx
    if (n1 === cur) return setErr('รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม')
```

รหัสใหม่ซ้ำรหัสเดิม → แจ้ง

**บรรทัด 40**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 41**

```tsx
      await changePassword(cur, n1)
```

ส่งรหัสเดิมและรหัสใหม่ (ระบบจะตรวจว่ารหัสเดิมถูกไหม)

**บรรทัด 42**

```tsx
      toast('เปลี่ยนรหัสผ่านแล้ว')
```

แสดง "เปลี่ยนรหัสผ่านแล้ว"

**บรรทัด 43**

```tsx
      onDone()
```

กลับหน้า My Account

**บรรทัด 44–46**

```tsx
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'เปลี่ยนรหัสผ่านไม่สำเร็จ')
    }
```

ถ้าพลาด (เช่น รหัสเดิมผิด) แสดงข้อความผิดพลาด

**บรรทัด 47**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 49–54**

```tsx
  const pw = (label: string, value: string, set: (v: string) => void, auto: string) => (
    <label className="fld">
      {label}
      <input className="in wide" type="password" autoComplete={auto} value={value} onChange={(e) => set(e.target.value)} />
    </label>
  )
```

ฟังก์ชันย่อ pw: สร้างช่องรหัสผ่านพร้อมป้ายชื่อ (บอกเบราว์เซอร์ว่าเป็นรหัสเดิมหรือรหัสใหม่ เพื่อช่วยจัดการรหัส)

**บรรทัด 56**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 57**

```tsx
    <div className="card acc">
```

การ์ด

**บรรทัด 58**

```tsx
      <AccountHead title="Change password" sub="Update the password for your account." />
```

หัวหน้า "Change password"

**บรรทัด 59**

```tsx
      <p className="hint">Enter your current password, then choose and confirm a new password.</p>
```

คำแนะนำ

**บรรทัด 60–62**

```tsx
      {pw('Current password', cur, setCur, 'current-password')}
      {pw('New password', n1, setN1, 'new-password')}
      {pw('Confirm new password', n2, setN2, 'new-password')}
```

ช่องรหัสเดิม รหัสใหม่ และยืนยัน

**บรรทัด 63–65**

```tsx
      <div className="form-err" role="alert">
        {err}
      </div>
```

กล่องข้อความผิดพลาด

**บรรทัด 66**

```tsx
      <hr className="thin" />
```

เส้นคั่น

**บรรทัด 67–72**

```tsx
      <div className="acc-actions">
        <Button onClick={onDone}>Cancel</Button>
        <Button variant="blue" onClick={handleSubmit}>
          Update password
        </Button>
      </div>
```

ปุ่ม Cancel และ Update password

**บรรทัด 73–75**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
