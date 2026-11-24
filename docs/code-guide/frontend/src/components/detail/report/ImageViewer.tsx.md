# `frontend/src/components/detail/report/ImageViewer.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/ImageViewer.tsx`](../../../../../../../frontend/src/components/detail/report/ImageViewer.tsx)

## ไฟล์นี้ทำอะไร

หน้าต่างดูรูปขนาดใหญ่ เลื่อนดูรูปก่อนหน้า/ถัดไปได้ (วนรอบ) พร้อมปุ่ม Download และ Close

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Button.tsx`](../../ui/Button.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../../ui/Icon.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](../../ui/Modal.tsx.md)
- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/ReportSection.tsx`](../sections/ReportSection.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 2**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 3**

```tsx
import Button from '../../ui/Button'
```

ดึงปุ่ม

**บรรทัด 4**

```tsx
import Icon from '../../ui/Icon'
```

ดึงไอคอน

**บรรทัด 5**

```tsx
import Modal from '../../ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 7–13**

```tsx
type ImageViewerProps = {
  images: Attachment[]
  /** รูปที่เปิด (null = ปิด) */
  index: number | null
  onDownload: (a: Attachment) => void
  onClose: () => void
}
```

รับค่า images (รูปทั้งหมด), index (รูปที่เปิด / null = ปิด), onDownload, onClose

**บรรทัด 15**

```tsx
/** ป๊อปอัพดูรูป (เลื่อนซ้าย/ขวาได้) */
```

คอมเมนต์

**บรรทัด 16**

```tsx
export default function ImageViewer({ images, index, onDownload, onClose }: ImageViewerProps) {
```

ประกาศชิ้นส่วน ImageViewer

**บรรทัด 17**

```tsx
  const [offset, setOffset] = useState(0)
```

จำนวนครั้งที่เลื่อนจากรูปแรกที่เปิด (บวก = ไปข้างหน้า, ลบ = ย้อนกลับ)

**บรรทัด 18**

```tsx
  if (index === null || !images.length) return null
```

ถ้าไม่ได้เปิด หรือไม่มีรูป ไม่วาดอะไร

**บรรทัด 19**

```tsx
  const n = images.length
```

จำนวนรูปทั้งหมด

**บรรทัด 20**

```tsx
  const i = (((index + offset) % n) + n) % n
```

คำนวณลำดับรูปที่แสดง แบบวนรอบ (เลื่อนเลยรูปสุดท้ายกลับไปรูปแรก และกลับกัน)

**บรรทัด 21**

```tsx
  const a = images[i]
```

รูปที่แสดง

**บรรทัด 22–25**

```tsx
  const close = () => {
    setOffset(0)
    onClose()
  }
```

ฟังก์ชัน close: รีเซ็ตการเลื่อน แล้วปิด

**บรรทัด 27**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 28–39**

```tsx
    <Modal
      open
      wide
      title="รูปภาพ"
      onClose={close}
      footer={
        <>
          <Button onClick={() => onDownload(a)}>Download</Button>
          <Button onClick={close}>Close</Button>
        </>
      }
    >
```

หน้าต่างกลางจอแบบกว้าง หัวเรื่อง "รูปภาพ" ปุ่ม Download (รูปที่แสดงอยู่) และ Close

**บรรทัด 40**

```tsx
      <div className="lightbox">
```

กล่องดูรูป

**บรรทัด 41–43**

```tsx
        <button className="icon-btn lb-nav" type="button" aria-label="Previous" onClick={() => setOffset((o) => o - 1)}>
          <Icon name="left" size={26} />
        </button>
```

ปุ่มย้อนกลับ (เลื่อน -1)

**บรรทัด 44**

```tsx
        <img className="lb-img" src={a.url} alt={a.name} />
```

รูปขนาดใหญ่

**บรรทัด 45–47**

```tsx
        <button className="icon-btn lb-nav" type="button" aria-label="Next" onClick={() => setOffset((o) => o + 1)}>
          <Icon name="right" size={26} />
        </button>
```

ปุ่มถัดไป (เลื่อน +1)

**บรรทัด 48**

```tsx
      </div>
```

ปิดกล่องดูรูป

**บรรทัด 49–51**

```tsx
      <div className="lb-cap">
        {a.name} ({i + 1}/{n})
      </div>
```

คำบรรยาย: ชื่อไฟล์ (ลำดับที่/ทั้งหมด)

**บรรทัด 52–54**

```tsx
    </Modal>
  )
}
```

ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
