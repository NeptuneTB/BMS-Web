# `frontend/src/components/ui/MenuItem.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/MenuItem.tsx`](../../../../../../../frontend/src/components/ui/MenuItem.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

รายการ 1 บรรทัดในเมนูเด้ง (เช่น "Delete account" ในเมนู More)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
type MenuItemProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 15**

```tsx
  label: React.ReactNode
```

label — ข้อความ

**บรรทัด 16**

```tsx
  danger?: boolean
```

danger — เป็นรายการอันตรายไหม (ตัวสีแดง)

**บรรทัด 17**

```tsx
  disabled?: boolean
```

disabled — กดไม่ได้ไหม

**บรรทัด 18**

```tsx
  className?: string
```

className — สไตล์เพิ่มเติม

**บรรทัด 19**

```tsx
  onClick: () => void
```

onClick — ทำอะไรเมื่อกด

**บรรทัด 20**

```tsx
}
```

ปิดรายการ

**บรรทัด 22**

```tsx
/** รายการในเมนูป๊อปอัพ */
```

คอมเมนต์

**บรรทัด 23**

```tsx
export default function MenuItem({ label, danger, disabled, className = '', onClick }: MenuItemProps) {
```

ประกาศชิ้นส่วน MenuItem

**บรรทัด 24**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 25**

```tsx
    <button type="button" className={`menu-item${danger ? ' danger' : ''} ${className}`.trim()} disabled={disabled} onClick={onClick}>
```

เป็นปุ่ม ใช้สไตล์ menu-item (+ danger ถ้าอันตราย) ปิดการกดตามค่า และทำงานเมื่อกด

**บรรทัด 26**

```tsx
      {label}
```

ข้อความ

**บรรทัด 27–29**

```tsx
    </button>
  )
}
```

ปิดปุ่ม ปิดการส่งคืน และปิดชิ้นส่วน
