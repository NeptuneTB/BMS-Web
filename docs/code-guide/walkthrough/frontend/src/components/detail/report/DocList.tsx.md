# `frontend/src/components/detail/report/DocList.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/report/DocList.tsx`](../../../../../../../../frontend/src/components/detail/report/DocList.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

การ์ด Documents: หัวการ์ด (จำนวนไฟล์ + ปุ่ม Download all files) และรายการเอกสาร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```tsx
import type { Attachment } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบ

**บรรทัด 16**

```tsx
import DocCard from './DocCard'
```

ดึงแถวเอกสาร 1 ไฟล์

**บรรทัด 18–25**

```tsx
type DocListProps = {
  files: Attachment[]
  canDelete: boolean
  onOpen: (a: Attachment) => void
  onDownload: (a: Attachment) => void
  onDelete: (a: Attachment) => void
  onDownloadAll: () => void
}
```

รับค่า files, canDelete, onOpen, onDownload, onDelete, onDownloadAll

**บรรทัด 27**

```tsx
/** การ์ด Documents: รายการเอกสาร + Download all files */
```

คอมเมนต์

**บรรทัด 28**

```tsx
export default function DocList({ files, canDelete, onOpen, onDownload, onDelete, onDownloadAll }: DocListProps) {
```

ประกาศชิ้นส่วน DocList

**บรรทัด 29**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 30**

```tsx
    <div className="att-card">
```

กล่องการ์ด

**บรรทัด 31**

```tsx
      <div className="att-head">
```

หัวการ์ด

**บรรทัด 32**

```tsx
        <b>Documents</b>
```

คำว่า Documents

**บรรทัด 33**

```tsx
        <small>{files.length} files</small>
```

จำนวนไฟล์

**บรรทัด 34–38**

```tsx
        {files.length > 0 && (
          <button type="button" className="lnk-btn right" onClick={onDownloadAll}>
            Download all files
          </button>
        )}
```

ถ้ามีไฟล์ แสดงปุ่ม Download all files

**บรรทัด 39**

```tsx
      </div>
```

ปิดหัวการ์ด

**บรรทัด 40**

```tsx
      <div className="doc-list">
```

กล่องรายการ

**บรรทัด 41–44**

```tsx
        {files.length ? (
          files.map((a) => (
            <DocCard key={a.id} file={a} canDelete={canDelete} onOpen={() => onOpen(a)} onDownload={() => onDownload(a)} onDelete={() => onDelete(a)} />
          ))
```

ถ้ามีไฟล์ วนสร้างแถวเอกสารทีละไฟล์ (ผูกปุ่มเปิด/ดาวน์โหลด/ลบเข้ากับไฟล์นั้น)

**บรรทัด 45–47**

```tsx
        ) : (
          <p className="muted pad">ยังไม่มีเอกสาร</p>
        )}
```

ไม่มีไฟล์ แสดง "ยังไม่มีเอกสาร"

**บรรทัด 48–51**

```tsx
      </div>
    </div>
  )
}
```

ปิดกล่องรายการ ปิดการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
