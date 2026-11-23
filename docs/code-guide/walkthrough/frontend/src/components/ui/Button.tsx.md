# `frontend/src/components/ui/Button.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/Button.tsx`](../../../../../../../frontend/src/components/ui/Button.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ปุ่มมาตรฐานของเว็บ — มีไอคอนและข้อความ เลือกสีได้ (หลัก / ฟ้า / อันตราย / เล็ก)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (25 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 26**

```tsx
import Icon, { type IconName } from './Icon'
```

ดึงชิ้นส่วนไอคอน และรายชื่อไอคอนที่มี

**บรรทัด 28**

```tsx
type ButtonProps = {
```

เริ่มบอกว่าปุ่มรับค่าอะไรบ้าง

**บรรทัด 29**

```tsx
  children?: React.ReactNode
```

children — ข้อความบนปุ่ม

**บรรทัด 30–31**

```tsx
  /** class เพิ่ม: primary | blue | danger | small (ใส่หลายตัวได้ เช่น "primary small") */
  variant?: string
```

variant — แบบของปุ่ม เช่น primary (ปุ่มหลักสีม่วง), danger (สีแดง), small (เล็ก) ใส่หลายแบบได้

**บรรทัด 32**

```tsx
  icon?: IconName
```

icon — ชื่อไอคอนที่แสดงหน้าข้อความ

**บรรทัด 33**

```tsx
  iconSize?: number
```

iconSize — ขนาดไอคอน

**บรรทัด 34**

```tsx
  type?: 'button' | 'submit'
```

type — button (ปุ่มธรรมดา) หรือ submit (ปุ่มส่งฟอร์ม)

**บรรทัด 35**

```tsx
  disabled?: boolean
```

disabled — ปิดการกดไหม

**บรรทัด 36**

```tsx
  title?: string
```

title — ข้อความที่โผล่เมื่อเอาเมาส์ชี้

**บรรทัด 37**

```tsx
  className?: string
```

className — ชื่อสไตล์เพิ่มเติม

**บรรทัด 38**

```tsx
  onClick?: () => void
```

onClick — จะทำอะไรเมื่อกด

**บรรทัด 39**

```tsx
}
```

ปิดรายการ

**บรรทัด 41**

```tsx
/** ปุ่มมาตรฐาน: icon + ข้อความ */
```

คอมเมนต์

**บรรทัด 42**

```tsx
export default function Button({ children, variant = '', icon, iconSize = 18, type = 'button', disabled, title, className = '', onClick }: ButtonProps) {
```

ประกาศชิ้นส่วน Button พร้อมค่าเริ่มต้น (ไม่ใส่ variant = ปุ่มธรรมดา, ไอคอนขนาด 18, ชนิด button)

**บรรทัด 43**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 44**

```tsx
    <button type={type} className={`btn ${variant} ${className}`.trim()} disabled={disabled} title={title} onClick={onClick}>
```

วาดปุ่มจริง: ใส่ชนิด, รวมชื่อสไตล์ btn + แบบ + สไตล์เพิ่ม, สถานะปิด, ข้อความชี้, และสิ่งที่ทำเมื่อกด

**บรรทัด 45**

```tsx
      {icon && <Icon name={icon} size={iconSize} />}
```

ถ้ามีชื่อไอคอน วาดไอคอน

**บรรทัด 46**

```tsx
      {children != null && <span>{children}</span>}
```

ถ้ามีข้อความ วาดข้อความ

**บรรทัด 47**

```tsx
    </button>
```

ปิดปุ่ม

**บรรทัด 48–49**

```tsx
  )
}
```

ปิดการส่งคืนและปิดชิ้นส่วน
