# `frontend/src/components/detail/report/ImageGrid.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/report/ImageGrid.tsx`](../../../../../../../../frontend/src/components/detail/report/ImageGrid.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

การ์ด Images: หัวการ์ด (จำนวนรูป + ปุ่ม Download all images) และตารางรูปย่อ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 16**

```tsx
import ImageCard from './ImageCard'
```

ดึงการ์ดรูป 1 รูป

**บรรทัด 18–24**

```tsx
type ImageGridProps = {
  images: Attachment[]
  canDelete: boolean
  onView: (index: number) => void
  onDelete: (a: Attachment) => void
  onDownloadAll: () => void
}
```

รับค่า images (รายการรูป), canDelete, onView (กดดูรูปที่ลำดับไหน), onDelete, onDownloadAll

**บรรทัด 26**

```tsx
/** การ์ด Images: ตารางรูป + Download all images */
```

คอมเมนต์

**บรรทัด 27**

```tsx
export default function ImageGrid({ images, canDelete, onView, onDelete, onDownloadAll }: ImageGridProps) {
```

ประกาศชิ้นส่วน ImageGrid

**บรรทัด 28**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 29**

```tsx
    <div className="att-card">
```

กล่องการ์ด

**บรรทัด 30**

```tsx
      <div className="att-head">
```

หัวการ์ด

**บรรทัด 31**

```tsx
        <b>Images</b>
```

คำว่า Images

**บรรทัด 32**

```tsx
        <small>{images.length} images</small>
```

จำนวนรูป

**บรรทัด 33–37**

```tsx
        {images.length > 0 && (
          <button type="button" className="lnk-btn right" onClick={onDownloadAll}>
            Download all images
          </button>
        )}
```

ถ้ามีรูป แสดงปุ่ม Download all images

**บรรทัด 38**

```tsx
      </div>
```

ปิดหัวการ์ด

**บรรทัด 39**

```tsx
      <div className="img-grid">
```

ตารางรูป

**บรรทัด 40–41**

```tsx
        {images.length ? (
          images.map((a, i) => <ImageCard key={a.id} image={a} canDelete={canDelete} onView={() => onView(i)} onDelete={() => onDelete(a)} />)
```

ถ้ามีรูป วนสร้างการ์ดรูปทีละรูป (ส่งลำดับไปตอนกดดู)

**บรรทัด 42–44**

```tsx
        ) : (
          <p className="muted pad">ยังไม่มีรูปภาพ</p>
        )}
```

ไม่มีรูป แสดง "ยังไม่มีรูปภาพ"

**บรรทัด 45–48**

```tsx
      </div>
    </div>
  )
}
```

ปิดตารางรูป ปิดกล่องการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
