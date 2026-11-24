# `frontend/src/components/ui/Button.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Button.tsx`](../../../../../../frontend/src/components/ui/Button.tsx)

## ไฟล์นี้ทำอะไร

ปุ่มมาตรฐานของเว็บ — มีไอคอนและข้อความ เลือกสีได้ (หลัก / ฟ้า / อันตราย / เล็ก)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Icon.tsx`](Icon.tsx.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/SectionHeader.tsx`](../detail/SectionHeader.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../detail/sections/ReportSection.tsx.md)
- [`frontend/src/components/ui/ConfirmDialog.tsx`](ConfirmDialog.tsx.md)
- [`frontend/src/components/ui/SignaturePad.tsx`](SignaturePad.tsx.md)
- [`frontend/src/pages/home/index.tsx`](../../pages/home/index.tsx.md)
- [`frontend/src/pages/login/index.tsx`](../../pages/login/index.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../../pages/my-account/ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/my-account/index.tsx`](../../pages/my-account/index.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import Icon, { type IconName } from './Icon'
```

ดึงชิ้นส่วนไอคอน และรายชื่อไอคอนที่มี

**บรรทัด 3**

```tsx
type ButtonProps = {
```

เริ่มบอกว่าปุ่มรับค่าอะไรบ้าง

**บรรทัด 4**

```tsx
  children?: React.ReactNode
```

children — ข้อความบนปุ่ม

**บรรทัด 5–6**

```tsx
  /** class เพิ่ม: primary | blue | danger | small (ใส่หลายตัวได้ เช่น "primary small") */
  variant?: string
```

variant — แบบของปุ่ม เช่น primary (ปุ่มหลักสีม่วง), danger (สีแดง), small (เล็ก) ใส่หลายแบบได้

**บรรทัด 7**

```tsx
  icon?: IconName
```

icon — ชื่อไอคอนที่แสดงหน้าข้อความ

**บรรทัด 8**

```tsx
  iconSize?: number
```

iconSize — ขนาดไอคอน

**บรรทัด 9**

```tsx
  type?: 'button' | 'submit'
```

type — button (ปุ่มธรรมดา) หรือ submit (ปุ่มส่งฟอร์ม)

**บรรทัด 10**

```tsx
  disabled?: boolean
```

disabled — ปิดการกดไหม

**บรรทัด 11**

```tsx
  title?: string
```

title — ข้อความที่โผล่เมื่อเอาเมาส์ชี้

**บรรทัด 12**

```tsx
  className?: string
```

className — ชื่อสไตล์เพิ่มเติม

**บรรทัด 13**

```tsx
  onClick?: () => void
```

onClick — จะทำอะไรเมื่อกด

**บรรทัด 14**

```tsx
}
```

ปิดรายการ

**บรรทัด 16**

```tsx
/** ปุ่มมาตรฐาน: icon + ข้อความ */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function Button({ children, variant = '', icon, iconSize = 18, type = 'button', disabled, title, className = '', onClick }: ButtonProps) {
```

ประกาศชิ้นส่วน Button พร้อมค่าเริ่มต้น (ไม่ใส่ variant = ปุ่มธรรมดา, ไอคอนขนาด 18, ชนิด button)

**บรรทัด 18**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 19**

```tsx
    <button type={type} className={`btn ${variant} ${className}`.trim()} disabled={disabled} title={title} onClick={onClick}>
```

วาดปุ่มจริง: ใส่ชนิด, รวมชื่อสไตล์ btn + แบบ + สไตล์เพิ่ม, สถานะปิด, ข้อความชี้, และสิ่งที่ทำเมื่อกด

**บรรทัด 20**

```tsx
      {icon && <Icon name={icon} size={iconSize} />}
```

ถ้ามีชื่อไอคอน วาดไอคอน

**บรรทัด 21**

```tsx
      {children != null && <span>{children}</span>}
```

ถ้ามีข้อความ วาดข้อความ

**บรรทัด 22**

```tsx
    </button>
```

ปิดปุ่ม

**บรรทัด 23–24**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
