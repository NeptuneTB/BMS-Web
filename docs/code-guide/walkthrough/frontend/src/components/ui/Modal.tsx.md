# `frontend/src/components/ui/Modal.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/Modal.tsx`](../../../../../../../frontend/src/components/ui/Modal.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

หน้าต่างกลางจอ (modal) — มีหัวเรื่อง ปุ่มปิด เนื้อหา และปุ่มด้านล่าง ปิดได้ด้วยการคลิกพื้นหลังหรือกด Esc

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```tsx
import { createPortal } from 'react-dom'
```

ดึง createPortal — ใช้วาดหน้าต่างไว้ท้ายหน้าเว็บ (นอกกล่องอื่น ๆ) เพื่อให้ลอยทับทุกอย่างได้

**บรรทัด 21**

```tsx
import { useEscape } from '../../hooks/useEscape'
```

ดึงตัวช่วยปิดด้วย Esc

**บรรทัด 22**

```tsx
import Icon from './Icon'
```

ดึงไอคอน

**บรรทัด 24**

```tsx
type ModalProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 25**

```tsx
  title?: string
```

title — หัวเรื่อง

**บรรทัด 26**

```tsx
  open: boolean
```

open — เปิดอยู่ไหม

**บรรทัด 27**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 28**

```tsx
  children?: React.ReactNode
```

children — เนื้อหาข้างใน

**บรรทัด 29–30**

```tsx
  /** ปุ่มด้านล่าง */
  footer?: React.ReactNode
```

footer — ปุ่มด้านล่าง

**บรรทัด 31**

```tsx
  wide?: boolean
```

wide — หน้าต่างแบบกว้าง

**บรรทัด 32**

```tsx
  className?: string
```

className — สไตล์เพิ่มเติม

**บรรทัด 33**

```tsx
}
```

ปิดรายการ

**บรรทัด 35**

```tsx
/** กล่อง modal กลางจอ (คลิกพื้นหลัง / Esc เพื่อปิด) */
```

คอมเมนต์

**บรรทัด 36**

```tsx
export default function Modal({ title, open, onClose, children, footer, wide, className = '' }: ModalProps) {
```

ประกาศชิ้นส่วน Modal

**บรรทัด 37**

```tsx
  useEscape(open, onClose)
```

ลงทะเบียนให้กด Esc แล้วปิดได้ (เฉพาะตอนเปิดอยู่)

**บรรทัด 38**

```tsx
  if (!open) return null
```

ถ้าไม่ได้เปิด ไม่ต้องวาดอะไร

**บรรทัด 39**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 40**

```tsx
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
```

พื้นหลังมืดเต็มจอ — ถ้ากดที่พื้นหลังตรง ๆ (ไม่ใช่ในหน้าต่าง) ให้ปิด

**บรรทัด 41**

```tsx
      <div className={`modal ${wide ? 'wide ' : ''}${className}`} role="dialog" aria-modal="true" aria-label={title}>
```

ตัวหน้าต่าง (ถ้า wide ใช้แบบกว้าง) พร้อมป้ายบอกโปรแกรมอ่านหน้าจอว่าเป็นหน้าต่างโต้ตอบ

**บรรทัด 42**

```tsx
        <div className="modal-head">
```

ส่วนหัวของหน้าต่าง

**บรรทัด 43**

```tsx
          <h3>{title}</h3>
```

หัวเรื่อง

**บรรทัด 44–46**

```tsx
          <button className="icon-btn" type="button" aria-label="Close" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
```

ปุ่มกากบาทมุมขวา กดแล้วปิด

**บรรทัด 47**

```tsx
        </div>
```

ปิดส่วนหัว

**บรรทัด 48**

```tsx
        <div className="modal-body">{children}</div>
```

ส่วนเนื้อหา

**บรรทัด 49**

```tsx
        {footer && <div className="modal-foot">{footer}</div>}
```

ถ้ามีปุ่มด้านล่าง วาดส่วนปุ่ม

**บรรทัด 50–51**

```tsx
      </div>
    </div>,
```

ปิดหน้าต่างและพื้นหลัง

**บรรทัด 52**

```tsx
    document.body,
```

บอกว่าให้วางไว้ที่ท้ายหน้าเว็บ (document.body)

**บรรทัด 53–54**

```tsx
  )
}
```

ปิดคำสั่งวาดและปิดชิ้นส่วน
