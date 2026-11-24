# `frontend/src/components/ui/MenuItem.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/MenuItem.tsx`](../../../../../../frontend/src/components/ui/MenuItem.tsx)

## ไฟล์นี้ทำอะไร

รายการ 1 บรรทัดในเมนูเด้ง (เช่น "Delete account" ในเมนู More)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../layout/ProfileMenu.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
type MenuItemProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 2**

```tsx
  label: React.ReactNode
```

label — ข้อความ

**บรรทัด 3**

```tsx
  danger?: boolean
```

danger — เป็นรายการอันตรายไหม (ตัวสีแดง)

**บรรทัด 4**

```tsx
  disabled?: boolean
```

disabled — กดไม่ได้ไหม

**บรรทัด 5**

```tsx
  className?: string
```

className — สไตล์เพิ่มเติม

**บรรทัด 6**

```tsx
  onClick: () => void
```

onClick — ทำอะไรเมื่อกด

**บรรทัด 7**

```tsx
}
```

ปิดรายการ

**บรรทัด 9**

```tsx
/** รายการในเมนูป๊อปอัพ */
```

คอมเมนต์

**บรรทัด 10**

```tsx
export default function MenuItem({ label, danger, disabled, className = '', onClick }: MenuItemProps) {
```

ประกาศชิ้นส่วน MenuItem

**บรรทัด 11**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 12**

```tsx
    <button type="button" className={`menu-item${danger ? ' danger' : ''} ${className}`.trim()} disabled={disabled} onClick={onClick}>
```

เป็นปุ่ม ใช้สไตล์ menu-item (+ danger ถ้าอันตราย) ปิดการกดตามค่า และทำงานเมื่อกด

**บรรทัด 13**

```tsx
      {label}
```

ข้อความ

**บรรทัด 14–16**

```tsx
    </button>
  )
}
```

ปิดปุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
