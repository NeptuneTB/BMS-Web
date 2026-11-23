# `frontend/src/components/detail/report/DocCard.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/report/DocCard.tsx`](../../../../../../../../frontend/src/components/detail/report/DocCard.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แถวเอกสาร 1 ไฟล์: ป้ายชนิดไฟล์ (PDF/XLSX ฯลฯ) ชื่อไฟล์ ชนิด·ขนาด และปุ่ม Open / Download / ลบ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 18**

```tsx
import { extOf, fmtSize } from '../../../utils/file'
```

ดึงตัวช่วยหานามสกุลและแสดงขนาด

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

**บรรทัด 22–28**

```tsx
type DocCardProps = {
  file: Attachment
  canDelete: boolean
  onOpen: () => void
  onDownload: () => void
  onDelete: () => void
}
```

รับค่า file, canDelete, onOpen, onDownload, onDelete

**บรรทัด 30**

```tsx
/** แถวเอกสาร: Open / Download / ลบ */
```

คอมเมนต์

**บรรทัด 31**

```tsx
export default function DocCard({ file: a, canDelete, onOpen, onDownload, onDelete }: DocCardProps) {
```

ประกาศชิ้นส่วน (ตั้งชื่อย่อ file เป็น a)

**บรรทัด 32**

```tsx
  const ext = extOf(a.name)
```

นามสกุลไฟล์ (ตัวพิมพ์ใหญ่)

**บรรทัด 33**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 34**

```tsx
    <div className="doc-row">
```

แถวเอกสาร

**บรรทัด 35**

```tsx
      <span className={`ftype ft-${ext.toLowerCase()}`}>{ext.length > 4 ? 'FILE' : ext}</span>
```

ป้ายชนิดไฟล์ — สีตามนามสกุล (ft-pdf ฯลฯ) ถ้านามสกุลยาวเกิน 4 ตัวแสดง FILE

**บรรทัด 36–41**

```tsx
      <div className="doc-name">
        <div>{a.name}</div>
        <small>
          {ext} · {fmtSize(a.size)}
        </small>
      </div>
```

ชื่อไฟล์ และบรรทัดเล็ก นามสกุล · ขนาด

**บรรทัด 42**

```tsx
      <div className="doc-btns">
```

กล่องปุ่ม

**บรรทัด 43–45**

```tsx
        <Button variant="small" onClick={onOpen}>
          Open
        </Button>
```

ปุ่ม Open

**บรรทัด 46–48**

```tsx
        <button className="lnk-btn" type="button" onClick={onDownload}>
          Download
        </button>
```

ลิงก์ Download

**บรรทัด 49–53**

```tsx
        {canDelete && (
          <button className="att-del" type="button" title="ลบไฟล์นี้" aria-label="Delete" onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        )}
```

ถ้าลบได้ ปุ่มถังขยะ

**บรรทัด 54–57**

```tsx
      </div>
    </div>
  )
}
```

ปิดกล่องปุ่ม ปิดแถว ปิดการส่งคืน และปิดชิ้นส่วน
