/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูปโปรไฟล์วงกลม (ถ้าไม่มีรูปจะแสดงไอคอนคน)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Icon.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/layout/ProfileMenu.tsx
 *   - pages/my-account/EditProfileForm.tsx
 *   - pages/my-account/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
import Icon from './Icon'

type AvatarProps = {
  user: { avatar?: string } | null
  size?: number
}

/** รูปโปรไฟล์ (ไม่มีรูป = ไอคอนคน) */
export default function Avatar({ user, size = 46 }: AvatarProps) {
  if (user?.avatar) return <img className="avatar-img" src={user.avatar} alt="" style={{ width: size, height: size }} />
  return (
    <span className="avatar-ico" style={{ width: size, height: size }}>
      <Icon name="user" size={size} />
    </span>
  )
}
