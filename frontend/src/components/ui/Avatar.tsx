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
