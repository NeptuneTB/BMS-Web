# `frontend/src/components/detail/SlidePanel.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/SlidePanel.tsx`](../../../../../../../frontend/src/components/detail/SlidePanel.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

กรอบแผงที่เลื่อนออกมาจากด้านขวา (มีหัวแผง ปุ่มปิด และเนื้อหา) ใช้ร่วมกันทั้งแผงรายละเอียด ฟอร์มเพิ่ม Request และแผงจัดการบัญชี

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (17 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 18**

```tsx
import { useEffect, useState } from 'react'
```

ดึง useEffect และ useState

**บรรทัด 19**

```tsx
import { createPortal } from 'react-dom'
```

ดึงตัววาดไว้ท้ายหน้าเว็บ

**บรรทัด 20**

```tsx
import { useEscape } from '../../hooks/useEscape'
```

ดึงตัวช่วยปิดด้วย Esc

**บรรทัด 21**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 23**

```tsx
type SlidePanelProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 24**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 25**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 26–27**

```tsx
  /** ส่วนหัวแผง (วันที่ / ปุ่ม Duplicate / More) — ปุ่มปิดใส่ให้อัตโนมัติ */
  head?: React.ReactNode
```

head — ส่วนหัวแผง (ปุ่มปิดใส่ให้อัตโนมัติ)

**บรรทัด 28**

```tsx
  children?: React.ReactNode
```

children — เนื้อหา

**บรรทัด 29**

```tsx
}
```

ปิดรายการ

**บรรทัด 31**

```tsx
/** แผงสไลด์ด้านขวา (ใช้ร่วมกัน: รายละเอียดอุปกรณ์ / เพิ่ม Request / จัดการบัญชี) */
```

คอมเมนต์

**บรรทัด 32**

```tsx
export default function SlidePanel({ open, onClose, head, children }: SlidePanelProps) {
```

ประกาศชิ้นส่วน SlidePanel

**บรรทัด 33**

```tsx
  // เลื่อนเข้าหลัง mount 1 เฟรม เพื่อให้เห็นแอนิเมชัน
```

คอมเมนต์: รอ 1 จังหวะการวาดก่อนเลื่อนเข้า เพื่อให้เห็นภาพเคลื่อนไหว

**บรรทัด 34**

```tsx
  const [shown, setShown] = useState(false)
```

ตัวแสดงว่าเลื่อนเข้ามาแล้วหรือยัง

**บรรทัด 35–39**

```tsx
  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [open])
```

เมื่อเปิด รอเบราว์เซอร์วาดเฟรมถัดไปแล้วค่อยตั้ง shown = true (CSS จะเลื่อนแผงเข้ามา) ถ้าปิดก่อนครบเฟรมก็ยกเลิก

**บรรทัด 40**

```tsx
  useEscape(open, onClose)
```

กด Esc แล้วปิดแผงได้

**บรรทัด 42**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 43**

```tsx
    <aside className={'panel' + (open && shown ? ' open' : '')} aria-hidden={!open}>
```

แผงด้านขวา — เพิ่มสไตล์ open เมื่อเปิดและพร้อมแล้ว (aria-hidden = บอกโปรแกรมอ่านหน้าจอว่าซ่อนอยู่)

**บรรทัด 44**

```tsx
      {open && (
```

ถ้าเปิดอยู่...

**บรรทัด 45**

```tsx
        <>
```

กลุ่มเปล่า

**บรรทัด 46**

```tsx
          <div className="panel-head">
```

ส่วนหัวแผง

**บรรทัด 47**

```tsx
            {head ?? <div className="p-spacer" />}
```

หัวที่ส่งมา (ถ้าไม่มี ใส่ช่องว่างแทน)

**บรรทัด 48–50**

```tsx
            <button className="icon-btn x" type="button" aria-label="Close" onClick={onClose}>
              <Icon name="close" size={26} />
            </button>
```

ปุ่มปิด (กากบาท)

**บรรทัด 51**

```tsx
          </div>
```

ปิดส่วนหัว

**บรรทัด 52**

```tsx
          <div className="panel-body">{children}</div>
```

ส่วนเนื้อหา

**บรรทัด 53–58**

```tsx
        </>
      )}
    </aside>,
    document.body,
  )
}
```

ปิดกลุ่ม ปิดเงื่อนไข ปิดแผง บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
