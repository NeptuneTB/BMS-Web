# `frontend/src/components/detail/SlidePanel.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/SlidePanel.tsx`](../../../../../../frontend/src/components/detail/SlidePanel.tsx)

## ไฟล์นี้ทำอะไร

กรอบแผงที่เลื่อนออกมาจากด้านขวา (มีหัวแผง ปุ่มปิด และเนื้อหา) ใช้ร่วมกันทั้งแผงรายละเอียด ฟอร์มเพิ่ม Request และแผงจัดการบัญชี

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md)
- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](DetailPanel.tsx.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useEffect, useState } from 'react'
```

ดึง useEffect และ useState

**บรรทัด 2**

```tsx
import { createPortal } from 'react-dom'
```

ดึงตัววาดไว้ท้ายหน้าเว็บ

**บรรทัด 3**

```tsx
import { useEscape } from '../../hooks/useEscape'
```

ดึงตัวช่วยปิดด้วย Esc

**บรรทัด 4**

```tsx
import Icon from '../ui/Icon'
```

ดึงไอคอน

**บรรทัด 6**

```tsx
type SlidePanelProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 7**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 8**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 9–10**

```tsx
  /** ส่วนหัวแผง (วันที่ / ปุ่ม Duplicate / More) — ปุ่มปิดใส่ให้อัตโนมัติ */
  head?: React.ReactNode
```

head — ส่วนหัวแผง (ปุ่มปิดใส่ให้อัตโนมัติ)

**บรรทัด 11**

```tsx
  children?: React.ReactNode
```

children — เนื้อหา

**บรรทัด 12**

```tsx
}
```

ปิดรายการ

**บรรทัด 14**

```tsx
/** แผงสไลด์ด้านขวา (ใช้ร่วมกัน: รายละเอียดอุปกรณ์ / เพิ่ม Request / จัดการบัญชี) */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function SlidePanel({ open, onClose, head, children }: SlidePanelProps) {
```

ประกาศชิ้นส่วน SlidePanel

**บรรทัด 16**

```tsx
  // เลื่อนเข้าหลัง mount 1 เฟรม เพื่อให้เห็นแอนิเมชัน
```

คอมเมนต์: รอ 1 จังหวะการวาดก่อนเลื่อนเข้า เพื่อให้เห็นภาพเคลื่อนไหว

**บรรทัด 17**

```tsx
  const [shown, setShown] = useState(false)
```

ตัวแสดงว่าเลื่อนเข้ามาแล้วหรือยัง

**บรรทัด 18–22**

```tsx
  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [open])
```

เมื่อเปิด รอเบราว์เซอร์วาดเฟรมถัดไปแล้วค่อยตั้ง shown = true (CSS จะเลื่อนแผงเข้ามา) ถ้าปิดก่อนครบเฟรมก็ยกเลิก

**บรรทัด 23**

```tsx
  useEscape(open, onClose)
```

กด Esc แล้วปิดแผงได้

**บรรทัด 25**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 26**

```tsx
    <aside className={'panel' + (open && shown ? ' open' : '')} aria-hidden={!open}>
```

แผงด้านขวา — เพิ่มสไตล์ open เมื่อเปิดและพร้อมแล้ว (aria-hidden = บอกโปรแกรมอ่านหน้าจอว่าซ่อนอยู่)

**บรรทัด 27**

```tsx
      {open && (
```

ถ้าเปิดอยู่...

**บรรทัด 28**

```tsx
        <>
```

กลุ่มเปล่า

**บรรทัด 29**

```tsx
          <div className="panel-head">
```

ส่วนหัวแผง

**บรรทัด 30**

```tsx
            {head ?? <div className="p-spacer" />}
```

หัวที่ส่งมา (ถ้าไม่มี ใส่ช่องว่างแทน)

**บรรทัด 31–33**

```tsx
            <button className="icon-btn x" type="button" aria-label="Close" onClick={onClose}>
              <Icon name="close" size={26} />
            </button>
```

ปุ่มปิด (กากบาท)

**บรรทัด 34**

```tsx
          </div>
```

ปิดส่วนหัว

**บรรทัด 35**

```tsx
          <div className="panel-body">{children}</div>
```

ส่วนเนื้อหา

**บรรทัด 36–41**

```tsx
        </>
      )}
    </aside>,
    document.body,
  )
}
```

ปิดกลุ่ม ปิดเงื่อนไข ปิดแผง บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
