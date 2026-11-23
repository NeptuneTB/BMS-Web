# `frontend/src/components/detail/report/ImageViewer.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/report/ImageViewer.tsx`](../../../../../../../../frontend/src/components/detail/report/ImageViewer.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

หน้าต่างดูรูปขนาดใหญ่ เลื่อนดูรูปก่อนหน้า/ถัดไปได้ (วนรอบ) พร้อมปุ่ม Download และ Close

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import { useState } from 'react'
```

ดึง useState

**บรรทัด 18**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 19**

```tsx
import Button from '../../ui/Button'
```

ดึงปุ่ม

**บรรทัด 20**

```tsx
import Icon from '../../ui/Icon'
```

ดึงไอคอน

**บรรทัด 21**

```tsx
import Modal from '../../ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 23–29**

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

**บรรทัด 31**

```tsx
/** ป๊อปอัพดูรูป (เลื่อนซ้าย/ขวาได้) */
```

คอมเมนต์

**บรรทัด 32**

```tsx
export default function ImageViewer({ images, index, onDownload, onClose }: ImageViewerProps) {
```

ประกาศชิ้นส่วน ImageViewer

**บรรทัด 33**

```tsx
  const [offset, setOffset] = useState(0)
```

จำนวนครั้งที่เลื่อนจากรูปแรกที่เปิด (บวก = ไปข้างหน้า, ลบ = ย้อนกลับ)

**บรรทัด 34**

```tsx
  if (index === null || !images.length) return null
```

ถ้าไม่ได้เปิด หรือไม่มีรูป ไม่วาดอะไร

**บรรทัด 35**

```tsx
  const n = images.length
```

จำนวนรูปทั้งหมด

**บรรทัด 36**

```tsx
  const i = (((index + offset) % n) + n) % n
```

คำนวณลำดับรูปที่แสดง แบบวนรอบ (เลื่อนเลยรูปสุดท้ายกลับไปรูปแรก และกลับกัน)

**บรรทัด 37**

```tsx
  const a = images[i]
```

รูปที่แสดง

**บรรทัด 38–41**

```tsx
  const close = () => {
    setOffset(0)
    onClose()
  }
```

ฟังก์ชัน close: รีเซ็ตการเลื่อน แล้วปิด

**บรรทัด 43**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 44–55**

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

**บรรทัด 56**

```tsx
      <div className="lightbox">
```

กล่องดูรูป

**บรรทัด 57–59**

```tsx
        <button className="icon-btn lb-nav" type="button" aria-label="Previous" onClick={() => setOffset((o) => o - 1)}>
          <Icon name="left" size={26} />
        </button>
```

ปุ่มย้อนกลับ (เลื่อน -1)

**บรรทัด 60**

```tsx
        <img className="lb-img" src={a.url} alt={a.name} />
```

รูปขนาดใหญ่

**บรรทัด 61–63**

```tsx
        <button className="icon-btn lb-nav" type="button" aria-label="Next" onClick={() => setOffset((o) => o + 1)}>
          <Icon name="right" size={26} />
        </button>
```

ปุ่มถัดไป (เลื่อน +1)

**บรรทัด 64**

```tsx
      </div>
```

ปิดกล่องดูรูป

**บรรทัด 65–67**

```tsx
      <div className="lb-cap">
        {a.name} ({i + 1}/{n})
      </div>
```

คำบรรยาย: ชื่อไฟล์ (ลำดับที่/ทั้งหมด)

**บรรทัด 68–70**

```tsx
    </Modal>
  )
}
```

ปิดหน้าต่าง ปิดการส่งคืน และปิดชิ้นส่วน
