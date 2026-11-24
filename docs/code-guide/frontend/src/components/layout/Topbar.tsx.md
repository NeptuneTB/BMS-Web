# `frontend/src/components/layout/Topbar.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/layout/`](README.md) · ไฟล์จริง: [`frontend/src/components/layout/Topbar.tsx`](../../../../../../frontend/src/components/layout/Topbar.tsx)

## ไฟล์นี้ทำอะไร

แถบสีม่วงด้านบน: ปุ่มเมนู (แสดงเฉพาะจอเล็ก), กระดิ่งแจ้งเตือน, เมนูโปรไฟล์ — ไอคอนเป็นสีขาวทุกหน้า

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/layout/NotificationBell.tsx`](NotificationBell.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](ProfileMenu.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/layout/AppLayout.tsx`](AppLayout.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 2**

```tsx
import NotificationBell from './NotificationBell'
```

ดึงกระดิ่งแจ้งเตือน

**บรรทัด 3**

```tsx
import ProfileMenu from './ProfileMenu'
```

ดึงเมนูโปรไฟล์

**บรรทัด 5–8**

```tsx
type TopbarProps = {
  /** ปุ่มเมนู (จอเล็ก) */
  onMenu?: () => void
}
```

รับค่า onMenu — ทำอะไรเมื่อกดปุ่มเมนู

**บรรทัด 10**

```tsx
/** แถบบน: ปุ่มเมนู (มือถือ) + กระดิ่ง + Profile — ไอคอนสีขาวทุกหน้า */
```

คอมเมนต์

**บรรทัด 11**

```tsx
export default function Topbar({ onMenu }: TopbarProps) {
```

ประกาศชิ้นส่วน Topbar

**บรรทัด 12**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 13**

```tsx
    <header className="topbar">
```

แถบด้านบน

**บรรทัด 14–16**

```tsx
      <button className="tb-btn burger" type="button" aria-label="Menu" onClick={onMenu}>
        <Icon name="menu" size={28} />
      </button>
```

ปุ่มเมนูขีด 3 ขีด (CSS ซ่อนไว้บนจอใหญ่) กดแล้วเรียก onMenu

**บรรทัด 17**

```tsx
      <div className="grow" />
```

ช่องว่างยืดได้ — ดันกระดิ่งและโปรไฟล์ไปชิดขวา

**บรรทัด 18**

```tsx
      <NotificationBell />
```

กระดิ่งแจ้งเตือน

**บรรทัด 19**

```tsx
      <ProfileMenu />
```

เมนูโปรไฟล์

**บรรทัด 20–22**

```tsx
    </header>
  )
}
```

ปิดแถบ ปิดการส่งคืน และปิดชิ้นส่วน
