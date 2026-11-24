# `frontend/src/components/ui/Modal.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Modal.tsx`](../../../../../../frontend/src/components/ui/Modal.tsx)

## ไฟล์นี้ทำอะไร

หน้าต่างกลางจอ (modal) — มีหัวเรื่อง ปุ่มปิด เนื้อหา และปุ่มด้านล่าง ปิดได้ด้วยการคลิกพื้นหลังหรือกด Esc

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Icon.tsx`](Icon.tsx.md)
- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../detail/sections/ReportSection.tsx.md)
- [`frontend/src/components/ui/ConfirmDialog.tsx`](ConfirmDialog.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { createPortal } from 'react-dom'
```

ดึง createPortal — ใช้วาดหน้าต่างไว้ท้ายหน้าเว็บ (นอกกล่องอื่น ๆ) เพื่อให้ลอยทับทุกอย่างได้

**บรรทัด 2**

```tsx
import { useEscape } from '../../hooks/useEscape'
```

ดึงตัวช่วยปิดด้วย Esc

**บรรทัด 3**

```tsx
import Icon from './Icon'
```

ดึงไอคอน

**บรรทัด 5**

```tsx
type ModalProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 6**

```tsx
  title?: string
```

title — หัวเรื่อง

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

**บรรทัด 9**

```tsx
  children?: React.ReactNode
```

children — เนื้อหาข้างใน

**บรรทัด 10–11**

```tsx
  /** ปุ่มด้านล่าง */
  footer?: React.ReactNode
```

footer — ปุ่มด้านล่าง

**บรรทัด 12**

```tsx
  wide?: boolean
```

wide — หน้าต่างแบบกว้าง

**บรรทัด 13**

```tsx
  className?: string
```

className — สไตล์เพิ่มเติม

**บรรทัด 14**

```tsx
}
```

ปิดรายการ

**บรรทัด 16**

```tsx
/** กล่อง modal กลางจอ (คลิกพื้นหลัง / Esc เพื่อปิด) */
```

คอมเมนต์

**บรรทัด 17**

```tsx
export default function Modal({ title, open, onClose, children, footer, wide, className = '' }: ModalProps) {
```

ประกาศชิ้นส่วน Modal

**บรรทัด 18**

```tsx
  useEscape(open, onClose)
```

ลงทะเบียนให้กด Esc แล้วปิดได้ (เฉพาะตอนเปิดอยู่)

**บรรทัด 19**

```tsx
  if (!open) return null
```

ถ้าไม่ได้เปิด ไม่ต้องวาดอะไร

**บรรทัด 20**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 21**

```tsx
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
```

พื้นหลังมืดเต็มจอ — ถ้ากดที่พื้นหลังตรง ๆ (ไม่ใช่ในหน้าต่าง) ให้ปิด

**บรรทัด 22**

```tsx
      <div className={`modal ${wide ? 'wide ' : ''}${className}`} role="dialog" aria-modal="true" aria-label={title}>
```

ตัวหน้าต่าง (ถ้า wide ใช้แบบกว้าง) พร้อมป้ายบอกโปรแกรมอ่านหน้าจอว่าเป็นหน้าต่างโต้ตอบ

**บรรทัด 23**

```tsx
        <div className="modal-head">
```

ส่วนหัวของหน้าต่าง

**บรรทัด 24**

```tsx
          <h3>{title}</h3>
```

หัวเรื่อง

**บรรทัด 25–27**

```tsx
          <button className="icon-btn" type="button" aria-label="Close" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
```

ปุ่มกากบาทมุมขวา กดแล้วปิด

**บรรทัด 28**

```tsx
        </div>
```

ปิดส่วนหัว

**บรรทัด 29**

```tsx
        <div className="modal-body">{children}</div>
```

ส่วนเนื้อหา

**บรรทัด 30**

```tsx
        {footer && <div className="modal-foot">{footer}</div>}
```

ถ้ามีปุ่มด้านล่าง วาดส่วนปุ่ม

**บรรทัด 31–32**

```tsx
      </div>
    </div>,
```

ปิดหน้าต่างและพื้นหลัง

**บรรทัด 33**

```tsx
    document.body,
```

บอกว่าให้วางไว้ที่ท้ายหน้าเว็บ (document.body)

**บรรทัด 34–35**

```tsx
  )
}
```

ปิดคำสั่งวาดและปิดชิ้นส่วน
