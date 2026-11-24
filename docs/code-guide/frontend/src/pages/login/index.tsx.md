# `frontend/src/pages/login/index.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/login/`](README.md) · ไฟล์จริง: [`frontend/src/pages/login/index.tsx`](../../../../../../frontend/src/pages/login/index.tsx)

## ไฟล์นี้ทำอะไร

หน้าเข้าสู่ระบบ: กรอก Username / Password แล้วกด Login → ส่งให้ระบบล็อกอิน (useAuth) ตรวจ
ถ้าล็อกอินอยู่แล้ว หน้านี้ใช้ "สลับบัญชี" ได้ และมีปุ่ม Cancel กลับหน้าแรก

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md)
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md)
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md)
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md)
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useEffect, useRef, useState } from 'react'
```

ดึง useEffect (ทำหลังวาด), useRef (ตัวชี้ไปที่ช่องกรอก), useState (เก็บค่า)

**บรรทัด 2**

```tsx
import { useNavigate } from 'react-router-dom'
```

ดึงเครื่องมือเปลี่ยนหน้า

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
import { toast } from '../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 7**

```tsx
import { fullName } from '../../utils/labels'
```

ดึงตัวช่วยสร้างชื่อ-นามสกุล

**บรรทัด 9**

```tsx
/** หน้าเข้าสู่ระบบ */
```

คอมเมนต์

**บรรทัด 10**

```tsx
export default function LoginPage() {
```

ประกาศหน้า LoginPage

**บรรทัด 11**

```tsx
  const { user, login } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (ถ้ามี) และฟังก์ชัน login

**บรรทัด 12**

```tsx
  const navigate = useNavigate()
```

หยิบเครื่องมือเปลี่ยนหน้า

**บรรทัด 13**

```tsx
  const userRef = useRef<HTMLInputElement>(null)
```

ตัวชี้ไปที่ช่อง Username (ใช้ย้ายเคอร์เซอร์ไปที่ช่องนี้)

**บรรทัด 14**

```tsx
  const [username, setUsername] = useState('')
```

ค่าที่พิมพ์ในช่อง Username

**บรรทัด 15**

```tsx
  const [password, setPassword] = useState('')
```

ค่าที่พิมพ์ในช่อง Password

**บรรทัด 16**

```tsx
  const [error, setError] = useState('')
```

ข้อความผิดพลาดที่แสดงใต้ฟอร์ม

**บรรทัด 17**

```tsx
  const [busy, setBusy] = useState(false)
```

กำลังส่งอยู่ไหม (ปิดปุ่มกันกดซ้ำ)

**บรรทัด 19–22**

```tsx
  useEffect(() => {
    document.title = 'Login · BMS'
    userRef.current?.focus()
  }, [])
```

ทำครั้งเดียวตอนเปิดหน้า: ตั้งชื่อแท็บเป็น "Login · BMS" และย้ายเคอร์เซอร์ไปที่ช่อง Username

**บรรทัด 24**

```tsx
  /** ส่งฟอร์มเข้าสู่ระบบ */
```

คอมเมนต์

**บรรทัด 25**

```tsx
  async function handleSubmit(e: React.FormEvent) {
```

ฟังก์ชัน handleSubmit — ทำงานเมื่อกด Login หรือกด Enter

**บรรทัด 26**

```tsx
    e.preventDefault()
```

ห้ามเบราว์เซอร์โหลดหน้าใหม่ (ปกติการส่งฟอร์มจะรีเฟรชหน้า)

**บรรทัด 27**

```tsx
    setError('')
```

ล้างข้อความผิดพลาดเดิม

**บรรทัด 28**

```tsx
    if (!username.trim() || !password) return setError('กรุณากรอก Username และ Password')
```

ถ้าไม่ได้กรอก Username หรือ Password แสดงข้อความ "กรุณากรอก Username และ Password" แล้วหยุด

**บรรทัด 29**

```tsx
    setBusy(true)
```

ทำเครื่องหมายว่ากำลังส่ง

**บรรทัด 30**

```tsx
    try {
```

เริ่มลองทำ

**บรรทัด 31**

```tsx
      await login(username.trim(), password)
```

ส่ง Username (ตัดช่องว่างหัวท้าย) และ Password ให้ระบบตรวจ แล้วรอผล

**บรรทัด 32**

```tsx
      toast('ยินดีต้อนรับ')
```

สำเร็จ: แสดงข้อความ "ยินดีต้อนรับ"

**บรรทัด 33**

```tsx
      navigate(ROUTES.home)
```

ไปหน้าแรก

**บรรทัด 34–35**

```tsx
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เข้าสู่ระบบไม่สำเร็จ')
```

ไม่สำเร็จ: แสดงข้อความผิดพลาดที่ได้ (เช่น "Username หรือ Password ไม่ถูกต้อง")

**บรรทัด 36–38**

```tsx
    } finally {
      setBusy(false)
    }
```

ไม่ว่าผลเป็นอย่างไร เลิกทำเครื่องหมายกำลังส่ง

**บรรทัด 39**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 41**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 42**

```tsx
    <div className="login-page">
```

พื้นหลังของหน้า Login

**บรรทัด 43**

```tsx
      <form className="login-card" onSubmit={handleSubmit}>
```

กล่องฟอร์ม — เมื่อส่งฟอร์มเรียก handleSubmit

**บรรทัด 44**

```tsx
        <div className="brand">Building management system (BMS)</div>
```

ชื่อระบบ

**บรรทัด 45**

```tsx
        <hr className="brand-line" />
```

เส้นคั่น

**บรรทัด 46**

```tsx
        <h1 className="page-title">Login</h1>
```

หัวข้อ Login

**บรรทัด 47**

```tsx
        <p className="page-sub">{user ? `ตอนนี้เข้าสู่ระบบเป็น ${fullName(user)} — เข้าสู่ระบบอีกบัญชีเพื่อสลับ` : 'กรุณาเข้าสู่ระบบเพื่อใช้งาน'}</p>
```

ข้อความรอง: ถ้าล็อกอินอยู่แล้ว "ตอนนี้เข้าสู่ระบบเป็น ... — เข้าสู่ระบบอีกบัญชีเพื่อสลับ" ไม่งั้น "กรุณาเข้าสู่ระบบเพื่อใช้งาน"

**บรรทัด 48–51**

```tsx
        <label className="fld">
          Username
          <input ref={userRef} className="in" autoComplete="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
```

ช่อง Username — เบราว์เซอร์ช่วยเติมชื่อที่เคยใช้ได้ (autoComplete) พิมพ์แล้วเก็บค่า

**บรรทัด 52–55**

```tsx
        <label className="fld">
          Password
          <input className="in" type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
```

ช่อง Password — แสดงเป็นจุด (type="password") พิมพ์แล้วเก็บค่า

**บรรทัด 56–58**

```tsx
        <div className="form-err" role="alert">
          {error}
        </div>
```

กล่องข้อความผิดพลาด (role="alert" = โปรแกรมอ่านหน้าจอจะอ่านทันทีเมื่อมีข้อความ)

**บรรทัด 59**

```tsx
        <div className="acc-actions">
```

กล่องปุ่ม

**บรรทัด 60**

```tsx
          {user && <Button onClick={() => navigate(ROUTES.home)}>Cancel</Button>}
```

ถ้าล็อกอินอยู่แล้ว แสดงปุ่ม Cancel กลับหน้าแรก

**บรรทัด 61–63**

```tsx
          <Button variant="blue" type="submit" disabled={busy}>
            Login
          </Button>
```

ปุ่ม Login (ปุ่มส่งฟอร์ม) — ปิดไว้ระหว่างกำลังส่ง

**บรรทัด 64–68**

```tsx
        </div>
      </form>
    </div>
  )
}
```

ปิดกล่องปุ่ม ปิดฟอร์ม ปิดพื้นหลัง ปิดการส่งคืน และปิดหน้า
