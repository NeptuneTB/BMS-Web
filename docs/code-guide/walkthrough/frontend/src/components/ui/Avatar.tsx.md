# `frontend/src/components/ui/Avatar.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/Avatar.tsx`](../../../../../../../frontend/src/components/ui/Avatar.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

รูปโปรไฟล์วงกลม — ถ้าผู้ใช้ไม่มีรูป จะแสดงไอคอนคนแทน

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```tsx
import Icon from './Icon'
```

ดึงไอคอน

**บรรทัด 18–21**

```tsx
type AvatarProps = {
  user: { avatar?: string } | null
  size?: number
}
```

รับค่า user (ต้องมีช่อง avatar หรือเป็น null) และ size (ขนาด)

**บรรทัด 23**

```tsx
/** รูปโปรไฟล์ (ไม่มีรูป = ไอคอนคน) */
```

คอมเมนต์

**บรรทัด 24**

```tsx
export default function Avatar({ user, size = 46 }: AvatarProps) {
```

ประกาศชิ้นส่วน (ขนาดเริ่มต้น 46 พิกเซล)

**บรรทัด 25**

```tsx
  if (user?.avatar) return <img className="avatar-img" src={user.avatar} alt="" style={{ width: size, height: size }} />
```

ถ้าผู้ใช้มีรูป แสดงรูปขนาดตามที่กำหนด (alt="" = รูปตกแต่ง โปรแกรมอ่านหน้าจอข้ามได้)

**บรรทัด 26–30**

```tsx
  return (
    <span className="avatar-ico" style={{ width: size, height: size }}>
      <Icon name="user" size={size} />
    </span>
  )
```

ไม่มีรูป: แสดงกล่องขนาดเท่ากันที่มีไอคอนคนอยู่ข้างใน

**บรรทัด 31**

```tsx
}
```

ปิดชิ้นส่วน
