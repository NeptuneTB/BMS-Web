# `frontend/src/components/detail/report/DocList.tsx`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/DocList.tsx`](../../../../../../../frontend/src/components/detail/report/DocList.tsx)

## ไฟล์นี้ทำอะไร

การ์ด Documents: หัวการ์ด (จำนวนไฟล์ + ปุ่ม Download all files) และรายการเอกสาร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/components/detail/report/DocCard.tsx`](DocCard.tsx.md)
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
import DocCard from './DocCard'
```

ดึงแถวเอกสาร 1 ไฟล์

**บรรทัด 4–11**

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

**บรรทัด 13**

```tsx
/** การ์ด Documents: รายการเอกสาร + Download all files */
```

คอมเมนต์

**บรรทัด 14**

```tsx
export default function DocList({ files, canDelete, onOpen, onDownload, onDelete, onDownloadAll }: DocListProps) {
```

ประกาศชิ้นส่วน DocList

**บรรทัด 15**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 16**

```tsx
    <div className="att-card">
```

กล่องการ์ด

**บรรทัด 17**

```tsx
      <div className="att-head">
```

หัวการ์ด

**บรรทัด 18**

```tsx
        <b>Documents</b>
```

คำว่า Documents

**บรรทัด 19**

```tsx
        <small>{files.length} files</small>
```

จำนวนไฟล์

**บรรทัด 20–24**

```tsx
        {files.length > 0 && (
          <button type="button" className="lnk-btn right" onClick={onDownloadAll}>
            Download all files
          </button>
        )}
```

ถ้ามีไฟล์ แสดงปุ่ม Download all files

**บรรทัด 25**

```tsx
      </div>
```

ปิดหัวการ์ด

**บรรทัด 26**

```tsx
      <div className="doc-list">
```

กล่องรายการ

**บรรทัด 27–30**

```tsx
        {files.length ? (
          files.map((a) => (
            <DocCard key={a.id} file={a} canDelete={canDelete} onOpen={() => onOpen(a)} onDownload={() => onDownload(a)} onDelete={() => onDelete(a)} />
          ))
```

ถ้ามีไฟล์ วนสร้างแถวเอกสารทีละไฟล์ (ผูกปุ่มเปิด/ดาวน์โหลด/ลบเข้ากับไฟล์นั้น)

**บรรทัด 31–33**

```tsx
        ) : (
          <p className="muted pad">ยังไม่มีเอกสาร</p>
        )}
```

ไม่มีไฟล์ แสดง "ยังไม่มีเอกสาร"

**บรรทัด 34–37**

```tsx
      </div>
    </div>
  )
}
```

ปิดกล่องรายการ ปิดการ์ด ปิดการส่งคืน และปิดชิ้นส่วน
