# `frontend/src/pages/login/index.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/pages/login/index.tsx`](../../../../../../../frontend/src/pages/login/index.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าเข้าสู่ระบบ: กรอก Username / Password แล้วกด Login → ส่งให้ระบบล็อกอิน (useAuth) ตรวจ
ถ้าล็อกอินอยู่แล้ว หน้านี้ใช้ "สลับบัญชี" ได้ และมีปุ่ม Cancel กลับหน้าแรก

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```tsx
import { useEffect, useRef, useState } from 'react'
```

ดึง useEffect (ทำหลังวาด), useRef (ตัวชี้ไปที่ช่องกรอก), useState (เก็บค่า)

**บรรทัด 19**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า

**บรรทัด 20**

```tsx
import Button from '../../components/ui/Button'
```

ดึงปุ่ม

**บรรทัด 21**

```tsx
import { ROUTES } from '../../config/routes'
```

ดึงรายชื่อที่อยู่ของหน้า

**บรรทัด 22**

```tsx
import { useAuth } from '../../hooks/useAuth'
```

ดึงทางลัดระบบล็อกอิน

**บรรทัด 23**

```tsx
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 24**

```tsx
import { fullName } from '../../utils/labels'
```

ดึงตัวช่วยสร้างชื่อ-นามสกุล

**บรรทัด 26**

```tsx
/** หน้าเข้าสู่ระบบ */
```

คอมเมนต์

**บรรทัด 27**

```tsx
export default function LoginPage() {
```

ประกาศหน้า LoginPage

**บรรทัด 28**

```tsx
  const { user, login } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (ถ้ามี) และฟังก์ชัน login

**บรรทัด 29**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 30**

```tsx
  const userRef = useRef<HTMLInputElement>(null)
```

ตัวชี้ไปที่ช่อง Username (ใช้ย้ายเคอร์เซอร์ไปที่ช่องนี้)

**บรรทัด 31**

```tsx
  const [username, setUsername] = useState('')
```

ค่าที่พิมพ์ในช่อง Username

**บรรทัด 32**

```tsx
  const [password, setPassword] = useState('')
```

ค่าที่พิมพ์ในช่อง Password

**บรรทัด 33**

```tsx
  const [error, setError] = useState('')
```

ข้อความผิดพลาดที่แสดงใต้ฟอร์ม

**บรรทัด 34**

```tsx
  const [busy, setBusy] = useState(false)
```

กำลังส่งอยู่ไหม (ปิดปุ่มกันกดซ้ำ)

**บรรทัด 36–39**

```tsx
  useEffect(() => {
    document.title = 'Login · BMS'
    userRef.current?.focus()
  }, [])
```

ทำครั้งเดียวตอนเปิดหน้า: ตั้งชื่อแท็บเป็น "Login · BMS" และย้ายเคอร์เซอร์ไปที่ช่อง Username

**บรรทัด 41**

```tsx
  /** ส่งฟอร์มเข้าสู่ระบบ */
```

คอมเมนต์

**บรรทัด 42**

```tsx
  async function handleSubmit(e: React.FormEvent) {
```

ฟังก์ชัน handleSubmit — ทำงานเมื่อกด Login หรือกด Enter

**บรรทัด 43**

```tsx
    e.preventDefault()
```

ห้ามเบราว์เซอร์โหลดหน้าใหม่ (ปกติการส่งฟอร์มจะรีเฟรชหน้า)

**บรรทัด 44**

```tsx
    setError('')
```

ล้างข้อความผิดพลาดเดิม

**บรรทัด 45**

```tsx
    if (!username.trim() || !password) return setError('กรุณากรอก Username และ Password')
```

ถ้าไม่ได้กรอก Username หรือ Password แสดงข้อความ "กรุณากรอก Username และ Password" แล้วหยุด

**บรรทัด 46**

```tsx
    setBusy(true)
```

ทำเครื่องหมายว่ากำลังส่ง

**บรรทัด 47**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 48**

```tsx
      await login(username.trim(), password)
```

ส่ง Username (ตัดช่องว่างหัวท้าย) และ Password ให้ระบบตรวจ แล้วรอผล

**บรรทัด 49**

```tsx
      toast('ยินดีต้อนรับ')
```

สำเร็จ: แสดงข้อความ "ยินดีต้อนรับ"

**บรรทัด 50**

```tsx
      navigate(ROUTES.home)
```

ไปหน้าแรก

**บรรทัด 51–52**

```tsx
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เข้าสู่ระบบไม่สำเร็จ')
```

ไม่สำเร็จ: แสดงข้อความผิดพลาดที่ได้ (เช่น "Username หรือ Password ไม่ถูกต้อง")

**บรรทัด 53–55**

```tsx
    } finally {
      setBusy(false)
    }
```

ไม่ว่าผลเป็นอย่างไร เลิกทำเครื่องหมายกำลังส่ง

**บรรทัด 56**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 58**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 59**

```tsx
    <div className="login-page">
```

พื้นหลังของหน้า Login

**บรรทัด 60**

```tsx
      <form className="login-card" onSubmit={handleSubmit}>
```

กล่องฟอร์ม — เมื่อส่งฟอร์มเรียก handleSubmit

**บรรทัด 61**

```tsx
        <div className="brand">Building management system (BMS)</div>
```

ชื่อระบบ

**บรรทัด 62**

```tsx
        <hr className="brand-line" />
```

เส้นคั่น

**บรรทัด 63**

```tsx
        <h1 className="page-title">Login</h1>
```

หัวข้อ Login

**บรรทัด 64**

```tsx
        <p className="page-sub">{user ? `ตอนนี้เข้าสู่ระบบเป็น ${fullName(user)} — เข้าสู่ระบบอีกบัญชีเพื่อสลับ` : 'กรุณาเข้าสู่ระบบเพื่อใช้งาน'}</p>
```

ข้อความรอง: ถ้าล็อกอินอยู่แล้ว "ตอนนี้เข้าสู่ระบบเป็น ... — เข้าสู่ระบบอีกบัญชีเพื่อสลับ" ไม่งั้น "กรุณาเข้าสู่ระบบเพื่อใช้งาน"

**บรรทัด 65–68**

```tsx
        <label className="fld">
          Username
          <input ref={userRef} className="in" autoComplete="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
```

ช่อง Username — เบราว์เซอร์ช่วยเติมชื่อที่เคยใช้ได้ (autoComplete) พิมพ์แล้วเก็บค่า

**บรรทัด 69–72**

```tsx
        <label className="fld">
          Password
          <input className="in" type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
```

ช่อง Password — แสดงเป็นจุด (type="password") พิมพ์แล้วเก็บค่า

**บรรทัด 73–75**

```tsx
        <div className="form-err" role="alert">
          {error}
        </div>
```

กล่องข้อความผิดพลาด (role="alert" = โปรแกรมอ่านหน้าจอจะอ่านทันทีเมื่อมีข้อความ)

**บรรทัด 76**

```tsx
        <div className="acc-actions">
```

กล่องปุ่ม

**บรรทัด 77**

```tsx
          {user && <Button onClick={() => navigate(ROUTES.home)}>Cancel</Button>}
```

ถ้าล็อกอินอยู่แล้ว แสดงปุ่ม Cancel กลับหน้าแรก

**บรรทัด 78–80**

```tsx
          <Button variant="blue" type="submit" disabled={busy}>
            Login
          </Button>
```

ปุ่ม Login (ปุ่มส่งฟอร์ม) — ปิดไว้ระหว่างกำลังส่ง

**บรรทัด 81–85**

```tsx
        </div>
      </form>
    </div>
  )
}
```

ปิดกล่องปุ่ม ปิดฟอร์ม ปิดพื้นหลัง ปิดการส่งคืน และปิดหน้า
