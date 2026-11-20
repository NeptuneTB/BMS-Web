import { useState } from 'react'
import { createAccount, type AccountInput } from '../../api/accounts.api'
import SlidePanel from '../../components/detail/SlidePanel'
import Button from '../../components/ui/Button'
import { toast } from '../../hooks/useToast'
import type { Role } from '../../types/account'

type AccountFormProps = {
  kind: Role
  /** เพิ่มสำเร็จ (id ของบัญชีใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}

const empty = () => ({ firstName: '', lastName: '', empId: '', jobTitle: '', company: '', username: '', password: '', level: 2 as 1 | 2 })

/** ฟอร์มเพิ่มบัญชี (ชื่อ, รหัสพนักงาน, ตำแหน่ง, บริษัท, Username, Password, ระดับ Admin) */
export default function AccountForm({ kind, onDone, onClose }: AccountFormProps) {
  const [f, setF] = useState(empty)
  const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))

  /** บันทึก */
  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    if (!f.firstName.trim() || !f.lastName.trim() || !f.username.trim() || !f.password) {
      return toast('กรุณากรอกช่องที่มีเครื่องหมาย * ให้ครบ', 'err')
    }
    if (f.password.length < 6) return toast('Password อย่างน้อย 6 ตัวอักษร', 'err')
    const data: AccountInput = {
      role: kind,
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      empId: f.empId.trim(),
      jobTitle: f.jobTitle.trim(),
      company: f.company.trim(),
      username: f.username.trim(),
      password: f.password,
      ...(kind === 'admin' ? { level: f.level } : {}),
    }
    try {
      const id = await createAccount(data)
      toast('เพิ่มบัญชีแล้ว')
      onDone(id)
    } catch (e) {
      toast(e instanceof Error ? e.message : 'ทำรายการไม่สำเร็จ', 'err')
    }
  }

  const req = (t: string) => (
    <span>
      {t} <b className="req">*</b>
    </span>
  )
  const text = (label: React.ReactNode, key: Exclude<keyof ReturnType<typeof empty>, 'level'>, extra?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <>
      <label className="f-label">{label}</label>
      <div className="f-ctl">
        <input className="in gray" value={f[key]} onChange={(e) => set({ [key]: e.target.value })} {...extra} />
      </div>
    </>
  )

  return (
    <SlidePanel open onClose={onClose}>
      <form className="form-grid" onSubmit={handleSubmit}>
        {text(req('First name'), 'firstName')}
        {text(req('Last name'), 'lastName')}
        {text('Employee ID', 'empId')}
        {text('Job title', 'jobTitle')}
        {text('Company', 'company')}
        {text(req('Username'), 'username', { autoComplete: 'off' })}
        {text(req('Password'), 'password', { autoComplete: 'off', placeholder: 'อย่างน้อย 6 ตัวอักษร' })}
        {kind === 'admin' && (
          <>
            <label className="f-label">{req('Level')}</label>
            <div className="f-ctl">
              <select className="in gray" value={f.level} onChange={(e) => set({ level: Number(e.target.value) as 1 | 2 })}>
                <option value={2}>Level 2 — จัดการบัญชี Admin ไม่ได้</option>
                <option value={1}>Level 1 — จัดการบัญชี Admin ได้</option>
              </select>
            </div>
          </>
        )}
        <div className="f-actions">
          <Button icon="reset" onClick={() => setF(empty())}>
            Reset
          </Button>
          <Button icon="check" type="submit">
            Apply
          </Button>
        </div>
      </form>
    </SlidePanel>
  )
}
