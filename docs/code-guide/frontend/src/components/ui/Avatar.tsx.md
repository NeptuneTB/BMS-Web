# `frontend/src/components/ui/Avatar.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Avatar.tsx`](../../../../../../frontend/src/components/ui/Avatar.tsx)

## ไฟล์นี้ทำอะไร

รูปโปรไฟล์วงกลม — ถ้าผู้ใช้ไม่มีรูป จะแสดงไอคอนคนแทน

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Icon.tsx`](Icon.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/ProfileMenu.tsx`](../layout/ProfileMenu.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../../pages/my-account/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import Icon from './Icon'
```

ดึงไอคอน

**บรรทัด 3–6**

```tsx
type AvatarProps = {
  user: { avatar?: string } | null
  size?: number
}
```

รับค่า user (ต้องมีช่อง avatar หรือเป็น null) และ size (ขนาด)

**บรรทัด 8**

```tsx
/** รูปโปรไฟล์ (ไม่มีรูป = ไอคอนคน) */
```

คอมเมนต์

**บรรทัด 9**

```tsx
export default function Avatar({ user, size = 46 }: AvatarProps) {
```

ประกาศชิ้นส่วน (ขนาดเริ่มต้น 46 พิกเซล)

**บรรทัด 10**

```tsx
  if (user?.avatar) return <img className="avatar-img" src={user.avatar} alt="" style={{ width: size, height: size }} />
```

ถ้าผู้ใช้มีรูป แสดงรูปขนาดตามที่กำหนด (alt="" = รูปตกแต่ง โปรแกรมอ่านหน้าจอข้ามได้)

**บรรทัด 11–15**

```tsx
  return (
    <span className="avatar-ico" style={{ width: size, height: size }}>
      <Icon name="user" size={size} />
    </span>
  )
```

ไม่มีรูป: แสดงกล่องขนาดเท่ากันที่มีไอคอนคนอยู่ข้างใน

**บรรทัด 16**

```tsx
}
```

ปิดชิ้นส่วน
