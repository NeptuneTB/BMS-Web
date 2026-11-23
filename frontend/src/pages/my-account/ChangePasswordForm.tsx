/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟอร์มเปลี่ยนรหัสผ่าน (รหัสเดิม / รหัสใหม่ / ยืนยัน)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/profile.api.ts
 *   - components/ui/Button.tsx
 *   - hooks/useToast.ts
 *   - pages/my-account/AccountHead.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/my-account/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { changePassword } from '../../api/profile.api'
import Button from '../../components/ui/Button'
import { toast } from '../../hooks/useToast'
import AccountHead from './AccountHead'

type ChangePasswordFormProps = {
  onDone: () => void
}

/** ฟอร์ม Change password */
export default function ChangePasswordForm({ onDone }: ChangePasswordFormProps) {
  const [cur, setCur] = useState('')
  const [n1, setN1] = useState('')
  const [n2, setN2] = useState('')
  const [err, setErr] = useState('')

  /** บันทึก */
  async function handleSubmit() {
    setErr('')
    if (!cur || !n1 || !n2) return setErr('กรุณากรอกข้อมูลให้ครบทุกช่อง')
    if (n1 !== n2) return setErr('รหัสผ่านใหม่และช่องยืนยันไม่ตรงกัน')
    if (n1 === cur) return setErr('รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม')
    try {
      await changePassword(cur, n1)
      toast('เปลี่ยนรหัสผ่านแล้ว')
      onDone()
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'เปลี่ยนรหัสผ่านไม่สำเร็จ')
    }
  }

  const pw = (label: string, value: string, set: (v: string) => void, auto: string) => (
    <label className="fld">
      {label}
      <input className="in wide" type="password" autoComplete={auto} value={value} onChange={(e) => set(e.target.value)} />
    </label>
  )

  return (
    <div className="card acc">
      <AccountHead title="Change password" sub="Update the password for your account." />
      <p className="hint">Enter your current password, then choose and confirm a new password.</p>
      {pw('Current password', cur, setCur, 'current-password')}
      {pw('New password', n1, setN1, 'new-password')}
      {pw('Confirm new password', n2, setN2, 'new-password')}
      <div className="form-err" role="alert">
        {err}
      </div>
      <hr className="thin" />
      <div className="acc-actions">
        <Button onClick={onDone}>Cancel</Button>
        <Button variant="blue" onClick={handleSubmit}>
          Update password
        </Button>
      </div>
    </div>
  )
}
