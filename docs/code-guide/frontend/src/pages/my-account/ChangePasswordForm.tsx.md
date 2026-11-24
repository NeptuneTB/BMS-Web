# `frontend/src/pages/my-account/ChangePasswordForm.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/my-account/`](README.md) · ไฟล์จริง: [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../../../../../../frontend/src/pages/my-account/ChangePasswordForm.tsx)

## ไฟล์นี้ทำอะไร

ฟอร์มเปลี่ยนรหัสผ่าน: รหัสเดิม, รหัสใหม่, ยืนยันรหัสใหม่ — ตรวจว่ากรอกครบ ตรงกัน และไม่ซ้ำรหัสเดิม

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/api/profile.api.ts`](../../api/profile.api.ts.md)
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/pages/my-account/AccountHead.tsx`](AccountHead.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-account/index.tsx`](index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import { changePassword } from '../../api/profile.api'
```

ดึงฟังก์ชันเปลี่ยนรหัสผ่าน

**บรรทัด 3**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 4**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 5**

```tsx
import AccountHead from './AccountHead'
```

ดึงหัวหน้า

**บรรทัด 7–9**

```tsx
type ChangePasswordFormProps = {
  onDone: () => void
}
```

รับค่า onDone

**บรรทัด 11**

```tsx
/** ฟอร์ม Change password */
```

คอมเมนต์

**บรรทัด 12**

```tsx
export default function ChangePasswordForm({ onDone }: ChangePasswordFormProps) {
```

ประกาศชิ้นส่วน ChangePasswordForm

**บรรทัด 13**

```tsx
  const [cur, setCur] = useState('')
```

รหัสผ่านเดิม

**บรรทัด 14**

```tsx
  const [n1, setN1] = useState('')
```

รหัสผ่านใหม่

**บรรทัด 15**

```tsx
  const [n2, setN2] = useState('')
```

ยืนยันรหัสผ่านใหม่

**บรรทัด 16**

```tsx
  const [err, setErr] = useState('')
```

ข้อความผิดพลาด

**บรรทัด 18**

```tsx
  /** บันทึก */
```

คอมเมนต์

**บรรทัด 19**

```tsx
  async function handleSubmit() {
```

ฟังก์ชัน handleSubmit (กด Update password)

**บรรทัด 20**

```tsx
    setErr('')
```

ล้างข้อความผิดพลาดเดิม

**บรรทัด 21**

```tsx
    if (!cur || !n1 || !n2) return setErr('กรุณากรอกข้อมูลให้ครบทุกช่อง')
```

กรอกไม่ครบ → "กรุณากรอกข้อมูลให้ครบทุกช่อง"

**บรรทัด 22**

```tsx
    if (n1 !== n2) return setErr('รหัสผ่านใหม่และช่องยืนยันไม่ตรงกัน')
```

รหัสใหม่กับช่องยืนยันไม่ตรงกัน → แจ้ง

**บรรทัด 23**

```tsx
    if (n1 === cur) return setErr('รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม')
```

รหัสใหม่ซ้ำรหัสเดิม → แจ้ง

**บรรทัด 24**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 25**

```tsx
      await changePassword(cur, n1)
```

ส่งรหัสเดิมและรหัสใหม่ (ระบบจะตรวจว่ารหัสเดิมถูกไหม)

**บรรทัด 26**

```tsx
      toast('เปลี่ยนรหัสผ่านแล้ว')
```

แสดง "เปลี่ยนรหัสผ่านแล้ว"

**บรรทัด 27**

```tsx
      onDone()
```

กลับหน้า My Account

**บรรทัด 28–30**

```tsx
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'เปลี่ยนรหัสผ่านไม่สำเร็จ')
    }
```

ถ้าพลาด (เช่น รหัสเดิมผิด) แสดงข้อความผิดพลาด

**บรรทัด 31**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 33–38**

```tsx
  const pw = (label: string, value: string, set: (v: string) => void, auto: string) => (
    <label className="fld">
      {label}
      <input className="in wide" type="password" autoComplete={auto} value={value} onChange={(e) => set(e.target.value)} />
    </label>
  )
```

ฟังก์ชันย่อ pw: สร้างช่องรหัสผ่านพร้อมป้ายชื่อ (บอกเบราว์เซอร์ว่าเป็นรหัสเดิมหรือรหัสใหม่ เพื่อช่วยจัดการรหัส)

**บรรทัด 40**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 41**

```tsx
    <div className="card acc">
```

การ์ด

**บรรทัด 42**

```tsx
      <AccountHead title="Change password" sub="Update the password for your account." />
```

หัวหน้า "Change password"

**บรรทัด 43**

```tsx
      <p className="hint">Enter your current password, then choose and confirm a new password.</p>
```

คำแนะนำ

**บรรทัด 44–46**

```tsx
      {pw('Current password', cur, setCur, 'current-password')}
      {pw('New password', n1, setN1, 'new-password')}
      {pw('Confirm new password', n2, setN2, 'new-password')}
```

ช่องรหัสเดิม รหัสใหม่ และยืนยัน

**บรรทัด 47–49**

```tsx
      <div className="form-err" role="alert">
        {err}
      </div>
```

กล่องข้อความผิดพลาด

**บรรทัด 50**

```tsx
      <hr className="thin" />
```

เส้นคั่น

**บรรทัด 51–56**

```tsx
      <div className="acc-actions">
        <Button onClick={onDone}>Cancel</Button>
        <Button variant="blue" onClick={handleSubmit}>
          Update password
        </Button>
      </div>
```

ปุ่ม Cancel และ Update password

**บรรทัด 57–59**

```tsx
    </div>
  )
}
```

ปิดการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
