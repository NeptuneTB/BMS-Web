/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้า My Account: แสดงข้อมูลตัวเองและบทบาท พร้อมปุ่มแก้ไขโปรไฟล์และเปลี่ยนรหัสผ่าน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Avatar.tsx
 *   - components/ui/Button.tsx
 *   - config/routes.ts
 *   - hooks/useAuth.ts
 *   - pages/my-account/AccountHead.tsx
 *   - pages/my-account/ChangePasswordForm.tsx
 *   - pages/my-account/EditProfileForm.tsx
 *   - utils/labels.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'
import { ROUTES } from '../../config/routes'
import { useAuth } from '../../hooks/useAuth'
import { roleLabel } from '../../utils/labels'
import ChangePasswordForm from './ChangePasswordForm'
import EditProfileForm from './EditProfileForm'
import AccountHead from './AccountHead'

/** หน้า My Account: ข้อมูลบัญชี + Edit profile + Change password
 *  /account = ดูข้อมูล, /account/edit = แก้โปรไฟล์, /account/password = เปลี่ยนรหัสผ่าน */
export default function MyAccount() {
  const { sub } = useParams()
  const { user: me } = useAuth()
  const navigate = useNavigate()
  const back = () => navigate(ROUTES.myAccount)

  /** เปิดฟอร์มแก้โปรไฟล์ */
  function openEditProfile() {
    navigate(ROUTES.myAccountEdit)
  }

  /** เปิดฟอร์มเปลี่ยนรหัสผ่าน */
  function openChangePassword() {
    navigate(ROUTES.myAccountPassword)
  }

  if (sub === 'edit') return <EditProfileForm onDone={back} />
  if (sub === 'password') return <ChangePasswordForm onDone={back} />

  const fields: [string, string | undefined][] = [
    ['First name', me?.firstName],
    ['Last name', me?.lastName],
    ['Employee ID', me?.empId],
    ['Job title', me?.jobTitle],
    ['Username', me?.username],
    ['Role', roleLabel(me)],
  ]

  return (
    <div className="card acc">
      <AccountHead title="My Account" sub="View your personal information and manage account security." />
      <div className="acc-row">
        <h2 className="sub-title s">Personal information</h2>
        <Button variant="blue" onClick={openEditProfile}>
          Edit profile
        </Button>
      </div>
      <div className="acc-info-wrap">
        <div className="info-grid">
          {fields.map(([l, v]) => (
            <div key={l} className="info">
              <div className="info-l">{l}</div>
              <div className="info-v">{v || '—'}</div>
            </div>
          ))}
        </div>
        <div className="avatar-big">
          <Avatar user={me} size={190} />
        </div>
      </div>
      <hr className="thin" />
      <div className="acc-row">
        <div>
          <h2 className="sub-title s">Security</h2>
          <p className="hint">Manage the password used to sign in to your account.</p>
        </div>
        <Button variant="blue" onClick={openChangePassword}>
          Change password
        </Button>
      </div>
    </div>
  )
}
