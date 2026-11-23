/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟอร์มแก้ไขข้อมูลส่วนตัวและรูปโปรไฟล์
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/profile.api.ts
 *   - components/ui/Avatar.tsx
 *   - components/ui/Button.tsx
 *   - hooks/useAuth.ts
 *   - hooks/useToast.ts
 *   - pages/my-account/AccountHead.tsx
 *   - utils/file.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/my-account/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useRef, useState } from 'react'
import { updateProfile, uploadAvatar } from '../../api/profile.api'
import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { toast } from '../../hooks/useToast'
import { blobToDataUrl, downscaleImage } from '../../utils/file'
import AccountHead from './AccountHead'

type EditProfileFormProps = {
  onDone: () => void
}

/** ฟอร์ม Edit profile */
export default function EditProfileForm({ onDone }: EditProfileFormProps) {
  const { user: me, refresh } = useAuth()
  const fileRef = useRef<HTMLInputElement>(null)
  const [f, setF] = useState({
    firstName: me?.firstName ?? '',
    lastName: me?.lastName ?? '',
    empId: me?.empId ?? '',
    jobTitle: me?.jobTitle ?? '',
  })
  const [avatar, setAvatar] = useState<{ preview: string; blob: Blob } | null>(null)

  /** เปลี่ยนรูปโปรไฟล์ (ย่อรูปก่อน แล้วแสดงตัวอย่าง) */
  async function handleAvatarChange(file: File) {
    try {
      const blob = await downscaleImage(file, 320, 0.85)
      setAvatar({ blob, preview: await blobToDataUrl(blob) })
    } catch {
      toast('ไฟล์รูปไม่ถูกต้อง', 'err')
    }
  }

  /** บันทึก */
  async function handleSubmit() {
    if (!f.firstName.trim()) return toast('กรุณากรอก First name', 'err')
    await updateProfile({
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      empId: f.empId.trim(),
      jobTitle: f.jobTitle.trim(),
    })
    if (avatar) await uploadAvatar(avatar.blob)
    await refresh()
    toast('บันทึกโปรไฟล์แล้ว')
    onDone()
  }

  const field = (label: string, key: keyof typeof f) => (
    <label className="fld">
      {label}
      <input className="in" value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} />
    </label>
  )

  return (
    <div className="card acc">
      <AccountHead title="Edit profile" sub="Update your personal information." />
      <h2 className="sub-title s">Personal information</h2>
      <div className="edit-grid">
        <div className="edit-fields">
          {field('First name', 'firstName')}
          {field('Last name', 'lastName')}
          {field('Employee ID', 'empId')}
          {field('Job title', 'jobTitle')}
        </div>
        <div className="avatar-big clickable" title="คลิกเพื่อเปลี่ยนรูปโปรไฟล์" onClick={() => fileRef.current?.click()}>
          <Avatar user={{ avatar: avatar?.preview ?? me?.avatar }} size={190} />
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleAvatarChange(file)
          }}
        />
      </div>
      <hr className="thin" />
      <div className="acc-actions">
        <Button onClick={onDone}>Cancel</Button>
        <Button variant="blue" onClick={handleSubmit}>
          Save changes
        </Button>
      </div>
    </div>
  )
}
