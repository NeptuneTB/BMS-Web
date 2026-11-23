# `frontend/src/components/layout/Topbar.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/layout/Topbar.tsx`](../../../../../../../frontend/src/components/layout/Topbar.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

แถบสีม่วงด้านบน: ปุ่มเมนู (แสดงเฉพาะจอเล็ก), กระดิ่งแจ้งเตือน, เมนูโปรไฟล์ — ไอคอนเป็นสีขาวทุกหน้า

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 17**

```tsx
import NotificationBell from './NotificationBell'
```

ดึงกระดิ่งแจ้งเตือน

**บรรทัด 18**

```tsx
import ProfileMenu from './ProfileMenu'
```

ดึงเมนูโปรไฟล์

**บรรทัด 20–23**

```tsx
type TopbarProps = {
  /** ปุ่มเมนู (จอเล็ก) */
  onMenu?: () => void
}
```

รับค่า onMenu — ทำอะไรเมื่อกดปุ่มเมนู

**บรรทัด 25**

```tsx
/** แถบบน: ปุ่มเมนู (มือถือ) + กระดิ่ง + Profile — ไอคอนสีขาวทุกหน้า */
```

คอมเมนต์

**บรรทัด 26**

```tsx
export default function Topbar({ onMenu }: TopbarProps) {
```

ประกาศชิ้นส่วน Topbar

**บรรทัด 27**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 28**

```tsx
    <header className="topbar">
```

แถบด้านบน

**บรรทัด 29–31**

```tsx
      <button className="tb-btn burger" type="button" aria-label="Menu" onClick={onMenu}>
        <Icon name="menu" size={28} />
      </button>
```

ปุ่มเมนูขีด 3 ขีด (CSS ซ่อนไว้บนจอใหญ่) กดแล้วเรียก onMenu

**บรรทัด 32**

```tsx
      <div className="grow" />
```

ช่องว่างยืดได้ — ดันกระดิ่งและโปรไฟล์ไปชิดขวา

**บรรทัด 33**

```tsx
      <NotificationBell />
```

กระดิ่งแจ้งเตือน

**บรรทัด 34**

```tsx
      <ProfileMenu />
```

เมนูโปรไฟล์

**บรรทัด 35–37**

```tsx
    </header>
  )
}
```

ปิดแถบ ปิดการส่งคืน และปิดชิ้นส่วน
