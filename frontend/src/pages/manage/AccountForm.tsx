import { useState } from 'react'
import { createUser, type UserInput } from '../../api/users.api'
import SlidePanel from '../../components/detail/SlidePanel'
import Button from '../../components/ui/Button'
import { useClientConfig } from '../../hooks/useClientConfig'
import { toast } from '../../hooks/useToast'
import { MANAGE } from '../../constants/manage'
import type { ManageKind, Role } from '../../types/user'

type AccountFormProps = {
  kind: ManageKind
  /** เพิ่มสำเร็จ (id ของบัญชีใหม่) */
  onDone: (newId: string | null) => void
  onClose: () => void
}

const empty = () => ({
  firstName: '',
  lastName: '',
  empId: '',
  jobTitle: '',
  company: '',
  username: '',
  password: '',
  role: '' as Role | '',
})

/** ฟอร์มเพิ่มบัญชี (ชื่อ, รหัสพนักงาน, ตำแหน่ง, บริษัท, Username, Password, บทบาท Admin / Super Admin) */
export default function AccountForm({ kind, onDone, onClose }: AccountFormProps) {
  const [f, setF] = useState(empty)
  const { passwordMinLength: minPw } = useClientConfig()
  const set = (patch: Partial<ReturnType<typeof empty>>) => setF((p) => ({ ...p, ...patch }))

  /** บันทึก */
  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    if (!f.firstName.trim() || !f.lastName.trim() || !f.username.trim() || !f.password) {
      return toast('กรุณากรอกช่องที่มีเครื่องหมาย * ให้ครบ', 'err')
    }
    if (f.password.length < minPw) return toast(`Password อย่างน้อย ${minPw} ตัวอักษร`, 'err')
    const data: UserInput = {
      // กลุ่ม admin เลือกได้ว่าเป็น Admin หรือ Super Admin (ค่าเริ่มต้น Admin)
      role: f.role || (kind === 'admin' ? 'ADMIN' : MANAGE[kind].roles[0]),
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      empId: f.empId.trim(),
      jobTitle: f.jobTitle.trim(),
      company: f.company.trim(),
      username: f.username.trim(),
      password: f.password,
    }
    try {
      const id = await createUser(data)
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
  const text = (
    label: React.ReactNode,
    key: Exclude<keyof ReturnType<typeof empty>, 'role'>,
    extra?: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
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
        {text(req('Password'), 'password', { autoComplete: 'off', placeholder: `อย่างน้อย ${minPw} ตัวอักษร` })}
        {kind === 'admin' && (
          <>
            <label className="f-label">{req('Role')}</label>
            <div className="f-ctl">
              <select className="in gray" value={f.role || 'ADMIN'} onChange={(e) => set({ role: e.target.value as Role })}>
                <option value="ADMIN">Admin — จัดการบัญชี Admin ไม่ได้</option>
                <option value="SUPER_ADMIN">Super Admin — จัดการบัญชี Admin ได้</option>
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
