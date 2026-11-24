# `frontend/src/components/detail/report/DocCard.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/DocCard.tsx`](../../../../../../../frontend/src/components/detail/report/DocCard.tsx)

## ไฟล์นี้ทำอะไร

แถวเอกสาร 1 ไฟล์: ป้ายชนิดไฟล์ (PDF/XLSX ฯลฯ) ชื่อไฟล์ ชนิด·ขนาด และปุ่ม Open / Download / ลบ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/ui/Button.tsx`](../../ui/Button.tsx.md)
- [`frontend/src/components/ui/Icon.tsx`](../../ui/Icon.tsx.md)
- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md)
- [`frontend/src/utils/file.ts`](../../../utils/file.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/report/DocList.tsx`](DocList.tsx.md)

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
import Button from '../../ui/Button'
```

ดึงปุ่ม

**บรรทัด 4**

```tsx
import Icon from '../../ui/Icon'
```

ดึงไอคอน

**บรรทัด 6–12**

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

**บรรทัด 14**

```tsx
/** แถวเอกสาร: Open / Download / ลบ */
```

คอมเมนต์

**บรรทัด 15**

```tsx
export default function DocCard({ file: a, canDelete, onOpen, onDownload, onDelete }: DocCardProps) {
```

ประกาศชิ้นส่วน (ตั้งชื่อย่อ file เป็น a)

**บรรทัด 16**

```tsx
  const ext = extOf(a.name)
```

นามสกุลไฟล์ (ตัวพิมพ์ใหญ่)

**บรรทัด 17**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 18**

```tsx
    <div className="doc-row">
```

แถวเอกสาร

**บรรทัด 19**

```tsx
      <span className={`ftype ft-${ext.toLowerCase()}`}>{ext.length > 4 ? 'FILE' : ext}</span>
```

ป้ายชนิดไฟล์ — สีตามนามสกุล (ft-pdf ฯลฯ) ถ้านามสกุลยาวเกิน 4 ตัวแสดง FILE

**บรรทัด 20–25**

```tsx
      <div className="doc-name">
        <div>{a.name}</div>
        <small>
          {ext} · {fmtSize(a.size)}
        </small>
      </div>
```

ชื่อไฟล์ และบรรทัดเล็ก นามสกุล · ขนาด

**บรรทัด 26**

```tsx
      <div className="doc-btns">
```

กล่องปุ่ม

**บรรทัด 27–29**

```tsx
        <Button variant="small" onClick={onOpen}>
          Open
        </Button>
```

ปุ่ม Open

**บรรทัด 30–32**

```tsx
        <button className="lnk-btn" type="button" onClick={onDownload}>
          Download
        </button>
```

ลิงก์ Download

**บรรทัด 33–37**

```tsx
        {canDelete && (
          <button className="att-del" type="button" title="ลบไฟล์นี้" aria-label="Delete" onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        )}
```

ถ้าลบได้ ปุ่มถังขยะ

**บรรทัด 38–41**

```tsx
      </div>
    </div>
  )
}
```

ปิดกล่องปุ่ม ปิดแถว ปิดการส่งคืน และปิดชิ้นส่วน
