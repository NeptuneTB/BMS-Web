# `frontend/src/components/detail/report/ImageCard.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/ImageCard.tsx`](../../../../../../../frontend/src/components/detail/report/ImageCard.tsx)

## ไฟล์นี้ทำอะไร

รูป 1 รูปในการ์ด Images: รูปย่อ (กดดูได้) ปุ่มลบ ชื่อไฟล์ ชนิด·ขนาด และลิงก์ View

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Icon.tsx`](../../ui/Icon.tsx.md)
- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md)
- [`frontend/src/utils/file.ts`](../../../utils/file.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/report/ImageGrid.tsx`](ImageGrid.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 2**

```tsx
import { extOf, fmtSize } from '../../../utils/file'
```

ดึงตัวช่วยหานามสกุลและแสดงขนาด

**บรรทัด 3**

```tsx
import Icon from '../../ui/Icon'
```

ดึงไอคอน

**บรรทัด 5–10**

```tsx
type ImageCardProps = {
  image: Attachment
  canDelete: boolean
  onView: () => void
  onDelete: () => void
}
```

รับค่า image (รูป), canDelete, onView, onDelete

**บรรทัด 12**

```tsx
/** การ์ดรูป: คลิกดู / View / ลบ */
```

คอมเมนต์

**บรรทัด 13**

```tsx
export default function ImageCard({ image: a, canDelete, onView, onDelete }: ImageCardProps) {
```

ประกาศชิ้นส่วน (ตั้งชื่อย่อ image เป็น a)

**บรรทัด 14**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 15**

```tsx
    <figure className="img-item">
```

กล่องรูป (figure = รูปพร้อมคำบรรยาย)

**บรรทัด 16**

```tsx
      <div className="thumb-wrap">
```

กล่องรูปย่อ

**บรรทัด 17**

```tsx
        <img className="thumb" src={a.url} alt={a.name} onClick={onView} />
```

รูปย่อ — กดแล้วเปิดดู

**บรรทัด 18–22**

```tsx
        {canDelete && (
          <button className="att-del" type="button" title="ลบไฟล์นี้" aria-label="Delete" onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        )}
```

ถ้าลบได้ ปุ่มถังขยะมุมรูป

**บรรทัด 23**

```tsx
      </div>
```

ปิดกล่องรูปย่อ

**บรรทัด 24**

```tsx
      <figcaption>{a.name}</figcaption>
```

ชื่อไฟล์ใต้รูป

**บรรทัด 25–28**

```tsx
      <div className="img-meta">
        <span>
          {extOf(a.name)} · {fmtSize(a.size)}
        </span>
```

บรรทัดข้อมูล: นามสกุล · ขนาด

**บรรทัด 29–31**

```tsx
        <button type="button" className="lnk-btn" onClick={onView}>
          View
        </button>
```

ลิงก์ View

**บรรทัด 32–35**

```tsx
      </div>
    </figure>
  )
}
```

ปิดบรรทัด ปิดกล่องรูป ปิดการส่งคืน และปิดชิ้นส่วน
