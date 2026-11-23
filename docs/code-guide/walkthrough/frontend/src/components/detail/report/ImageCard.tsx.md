# `frontend/src/components/detail/report/ImageCard.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/report/ImageCard.tsx`](../../../../../../../../frontend/src/components/detail/report/ImageCard.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูป 1 รูปในการ์ด Images: รูปย่อ (กดดูได้) ปุ่มลบ ชื่อไฟล์ ชนิด·ขนาด และลิงก์ View

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 17**

```tsx
import { extOf, fmtSize } from '../../../utils/file'
```

ดึงตัวช่วยหานามสกุลและแสดงขนาด

**บรรทัด 18**

```tsx
import Icon from '../../ui/Icon'
```

ดึงไอคอน

**บรรทัด 20–25**

```tsx
type ImageCardProps = {
  image: Attachment
  canDelete: boolean
  onView: () => void
  onDelete: () => void
}
```

รับค่า image (รูป), canDelete, onView, onDelete

**บรรทัด 27**

```tsx
/** การ์ดรูป: คลิกดู / View / ลบ */
```

คอมเมนต์

**บรรทัด 28**

```tsx
export default function ImageCard({ image: a, canDelete, onView, onDelete }: ImageCardProps) {
```

ประกาศชิ้นส่วน (ตั้งชื่อย่อ image เป็น a)

**บรรทัด 29**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 30**

```tsx
    <figure className="img-item">
```

กล่องรูป (figure = รูปพร้อมคำบรรยาย)

**บรรทัด 31**

```tsx
      <div className="thumb-wrap">
```

กล่องรูปย่อ

**บรรทัด 32**

```tsx
        <img className="thumb" src={a.url} alt={a.name} onClick={onView} />
```

รูปย่อ — กดแล้วเปิดดู

**บรรทัด 33–37**

```tsx
        {canDelete && (
          <button className="att-del" type="button" title="ลบไฟล์นี้" aria-label="Delete" onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        )}
```

ถ้าลบได้ ปุ่มถังขยะมุมรูป

**บรรทัด 38**

```tsx
      </div>
```

ปิดกล่องรูปย่อ

**บรรทัด 39**

```tsx
      <figcaption>{a.name}</figcaption>
```

ชื่อไฟล์ใต้รูป

**บรรทัด 40–43**

```tsx
      <div className="img-meta">
        <span>
          {extOf(a.name)} · {fmtSize(a.size)}
        </span>
```

บรรทัดข้อมูล: นามสกุล · ขนาด

**บรรทัด 44–46**

```tsx
        <button type="button" className="lnk-btn" onClick={onView}>
          View
        </button>
```

ลิงก์ View

**บรรทัด 47–50**

```tsx
      </div>
    </figure>
  )
}
```

ปิดบรรทัด ปิดกล่องรูป ปิดการส่งคืน และปิดชิ้นส่วน
