# `frontend/src/components/ui/PopupMenu.tsx`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/PopupMenu.tsx`](../../../../../../frontend/src/components/ui/PopupMenu.tsx)

## ไฟล์นี้ทำอะไร

เมนูเล็กที่เด้งออกมาใต้ปุ่ม (เมนู More, เมนูโปรไฟล์, รายการกระดิ่ง) — ปิดเมื่อคลิกนอกเมนู กด Esc หรือกดรายการในเมนู

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../layout/ProfileMenu.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useLayoutEffect, useRef, useState } from 'react'
```

ดึงเครื่องมือ React: useLayoutEffect (ทำทันทีหลังวาดแต่ก่อนแสดงบนจอ — ใช้คำนวณตำแหน่งโดยไม่กระพริบ), useRef, useState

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

**บรรทัด 5**

```tsx
type PopupMenuProps = {
```

เริ่มบอกค่าที่รับ

**บรรทัด 6–7**

```tsx
  /** ปุ่มที่กดเปิดเมนู (null = ปิด) */
  anchor: HTMLElement | null
```

anchor — ปุ่มที่กดเปิดเมนู (null = เมนูปิด)

**บรรทัด 8**

```tsx
  onClose: () => void
```

onClose — ทำอะไรเมื่อปิด

**บรรทัด 9**

```tsx
  children?: React.ReactNode
```

children — รายการในเมนู

**บรรทัด 10**

```tsx
  className?: string
```

className — สไตล์เพิ่มเติม

**บรรทัด 11**

```tsx
  align?: 'left' | 'right'
```

align — ชิดขอบซ้ายหรือขวาของปุ่ม

**บรรทัด 12**

```tsx
}
```

ปิดรายการ

**บรรทัด 14**

```tsx
/** เมนูป๊อปอัพใต้ปุ่ม (More / Profile / Bell) — คลิกนอกเมนูหรือ Esc เพื่อปิด */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function PopupMenu({ anchor, onClose, children, className = '', align = 'right' }: PopupMenuProps) {
```

ประกาศชิ้นส่วน (ค่าเริ่มต้นชิดขวา)

**บรรทัด 16**

```tsx
  const ref = useRef<HTMLDivElement>(null)
```

ตัวชี้ไปที่กล่องเมนูจริงในหน้า (ใช้วัดความกว้าง)

**บรรทัด 17**

```tsx
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
```

ตำแหน่งของเมนู (บน, ซ้าย) — เริ่มต้นยังไม่รู้

**บรรทัด 18**

```tsx
  useEscape(!!anchor, onClose)
```

กด Esc แล้วปิดได้ (เฉพาะตอนเมนูเปิด)

**บรรทัด 20**

```tsx
  // วางเมนูใต้ปุ่ม และกันล้นจอ
```

คอมเมนต์

**บรรทัด 21**

```tsx
  useLayoutEffect(() => {
```

ทำเมื่อปุ่มหรือการชิดขอบเปลี่ยน

**บรรทัด 22**

```tsx
    if (!anchor || !ref.current) return
```

ถ้าเมนูไม่ได้เปิด หรือยังไม่มีกล่อง ไม่ต้องทำ

**บรรทัด 23**

```tsx
    const r = anchor.getBoundingClientRect()
```

วัดตำแหน่งของปุ่มบนจอ

**บรรทัด 24**

```tsx
    const w = ref.current.offsetWidth
```

วัดความกว้างของเมนู

**บรรทัด 25**

```tsx
    const left = align === 'right' ? r.right - w : r.left
```

ถ้าชิดขวา ให้ขอบขวาของเมนูตรงกับขอบขวาของปุ่ม ไม่งั้นให้ขอบซ้ายตรงกัน

**บรรทัด 26**

```tsx
    setPos({ top: r.bottom + 6, left: Math.max(8, Math.min(left, window.innerWidth - w - 8)) })
```

วางเมนูต่ำกว่าปุ่ม 6 พิกเซล และบีบไม่ให้ล้นขอบจอ (เว้นขอบ 8 พิกเซล)

**บรรทัด 27**

```tsx
  }, [anchor, align])
```

ปิด

**บรรทัด 29**

```tsx
  // คลิกนอกเมนูแล้วปิด
```

คอมเมนต์

**บรรทัด 30**

```tsx
  useLayoutEffect(() => {
```

ทำเมื่อปุ่มหรือฟังก์ชันปิดเปลี่ยน

**บรรทัด 31**

```tsx
    if (!anchor) return
```

ถ้าเมนูปิดอยู่ ไม่ต้องทำ

**บรรทัด 32**

```tsx
    const off = (e: MouseEvent) => {
```

สร้างฟังก์ชัน off ที่ทำงานเมื่อมีการกดเมาส์ที่ใดก็ได้

**บรรทัด 33**

```tsx
      const t = e.target as Node
```

สิ่งที่ถูกกด

**บรรทัด 34**

```tsx
      if (!ref.current?.contains(t) && !anchor.contains(t)) onClose()
```

ถ้าไม่ได้กดในเมนูและไม่ได้กดที่ปุ่ม ให้ปิดเมนู

**บรรทัด 35**

```tsx
    }
```

ปิดฟังก์ชัน off

**บรรทัด 36**

```tsx
    document.addEventListener('mousedown', off)
```

เริ่มฟังการกดเมาส์ทั้งหน้า

**บรรทัด 37**

```tsx
    return () => document.removeEventListener('mousedown', off)
```

เมื่อเมนูปิด เลิกฟัง (กันทำงานค้าง)

**บรรทัด 38**

```tsx
  }, [anchor, onClose])
```

ปิด

**บรรทัด 40**

```tsx
  if (!anchor) return null
```

ถ้าเมนูไม่ได้เปิด ไม่วาดอะไร

**บรรทัด 41**

```tsx
  return createPortal(
```

เริ่มวาดไว้ท้ายหน้าเว็บ

**บรรทัด 42–45**

```tsx
    <div
      ref={ref}
      className={`popmenu ${className}`}
      style={{ top: pos?.top ?? -9999, left: pos?.left ?? -9999 }}
```

กล่องเมนู: ผูกตัวชี้, ใส่สไตล์, วางตามตำแหน่งที่คำนวณ (ถ้ายังไม่รู้ตำแหน่ง ซ่อนไว้นอกจอที่ -9999)

**บรรทัด 46–49**

```tsx
      onClick={(e) => {
        // กดรายการในเมนูแล้วปิดเมนู
        if ((e.target as HTMLElement).closest('.menu-item')) onClose()
      }}
```

เมื่อคลิกในเมนู ถ้าสิ่งที่คลิกเป็นรายการเมนู ให้ปิดเมนู

**บรรทัด 50**

```tsx
    >
```

ปิดการตั้งค่ากล่อง

**บรรทัด 51**

```tsx
      {children}
```

รายการในเมนู

**บรรทัด 52–55**

```tsx
    </div>,
    document.body,
  )
}
```

ปิดกล่อง บอกว่าวางท้ายหน้าเว็บ ปิดคำสั่งวาด และปิดชิ้นส่วน
