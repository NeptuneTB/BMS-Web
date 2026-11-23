/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าเข้าสู่ระบบ: กรอก Username / Password แล้วส่งให้ระบบตรวจ (ผ่าน useAuth → auth.api)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *   - config/routes.ts
 *   - hooks/useAuth.ts
 *   - hooks/useToast.ts
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../hooks/useAuth'
import { toast } from '../../hooks/useToast'
import { fullName } from '../../utils/labels'

/** หน้าเข้าสู่ระบบ */
export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const userRef = useRef<HTMLInputElement>(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Login · BMS'
    userRef.current?.focus()
  }, [])

  /** ส่งฟอร์มเข้าสู่ระบบ */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password) return setError('กรุณากรอก Username และ Password')
    setBusy(true)
    try {
      await login(username.trim(), password)
      toast('ยินดีต้อนรับ')
      navigate(ROUTES.home)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เข้าสู่ระบบไม่สำเร็จ')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="brand">Building management system (BMS)</div>
        <hr className="brand-line" />
        <h1 className="page-title">Login</h1>
        <p className="page-sub">{user ? `ตอนนี้เข้าสู่ระบบเป็น ${fullName(user)} — เข้าสู่ระบบอีกบัญชีเพื่อสลับ` : 'กรุณาเข้าสู่ระบบเพื่อใช้งาน'}</p>
        <label className="fld">
          Username
          <input ref={userRef} className="in" autoComplete="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label className="fld">
          Password
          <input className="in" type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <div className="form-err" role="alert">
          {error}
        </div>
        <div className="acc-actions">
          {user && <Button onClick={() => navigate(ROUTES.home)}>Cancel</Button>}
          <Button variant="blue" type="submit" disabled={busy}>
            Login
          </Button>
        </div>
      </form>
    </div>
  )
}
