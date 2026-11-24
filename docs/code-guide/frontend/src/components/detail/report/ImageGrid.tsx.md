# `frontend/src/components/detail/report/ImageGrid.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/ImageGrid.tsx`](../../../../../../../frontend/src/components/detail/report/ImageGrid.tsx)

## ไฟล์นี้ทำอะไร

การ์ด Images: หัวการ์ด (จำนวนรูป + ปุ่ม Download all images) และตารางรูปย่อ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/detail/report/ImageCard.tsx`](ImageCard.tsx.md)
- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/ReportSection.tsx`](../sections/ReportSection.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 2**

```tsx
import ImageCard from './ImageCard'
```

ดึงการ์ดรูป 1 รูป

**บรรทัด 4–10**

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

**บรรทัด 12**

```tsx
/** การ์ด Images: ตารางรูป + Download all images */
```

คอมเมนต์

**บรรทัด 13**

```tsx
export default function ImageGrid({ images, canDelete, onView, onDelete, onDownloadAll }: ImageGridProps) {
```

ประกาศชิ้นส่วน ImageGrid

**บรรทัด 14**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 15**

```tsx
    <div className="att-card">
```

กล่องการ์ด

**บรรทัด 16**

```tsx
      <div className="att-head">
```

หัวการ์ด

**บรรทัด 17**

```tsx
        <b>Images</b>
```

คำว่า Images

**บรรทัด 18**

```tsx
        <small>{images.length} images</small>
```

จำนวนรูป

**บรรทัด 19–23**

```tsx
        {images.length > 0 && (
          <button type="button" className="lnk-btn right" onClick={onDownloadAll}>
            Download all images
          </button>
        )}
```

ถ้ามีรูป แสดงปุ่ม Download all images

**บรรทัด 24**

```tsx
      </div>
```

ปิดหัวการ์ด

**บรรทัด 25**

```tsx
      <div className="img-grid">
```

ตารางรูป

**บรรทัด 26–27**

```tsx
        {images.length ? (
          images.map((a, i) => <ImageCard key={a.id} image={a} canDelete={canDelete} onView={() => onView(i)} onDelete={() => onDelete(a)} />)
```

ถ้ามีรูป วนสร้างการ์ดรูปทีละรูป (ส่งลำดับไปตอนกดดู)

**บรรทัด 28–30**

```tsx
        ) : (
          <p className="muted pad">ยังไม่มีรูปภาพ</p>
        )}
```

ไม่มีรูป แสดง "ยังไม่มีรูปภาพ"

**บรรทัด 31–34**

```tsx
      </div>
    </div>
  )
}
```

ปิดตารางรูป ปิดกล่องการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
