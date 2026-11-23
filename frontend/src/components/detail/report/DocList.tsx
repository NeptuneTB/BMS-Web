/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   การ์ดรวมเอกสารของงาน พร้อมปุ่มดาวน์โหลดทั้งหมด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/detail/report/DocCard.tsx
 *   - types/attachment.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/ReportSection.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { Attachment } from '../../../types/attachment'
import DocCard from './DocCard'

type DocListProps = {
  files: Attachment[]
  canDelete: boolean
  onOpen: (a: Attachment) => void
  onDownload: (a: Attachment) => void
  onDelete: (a: Attachment) => void
  onDownloadAll: () => void
}

/** การ์ด Documents: รายการเอกสาร + Download all files */
export default function DocList({ files, canDelete, onOpen, onDownload, onDelete, onDownloadAll }: DocListProps) {
  return (
    <div className="att-card">
      <div className="att-head">
        <b>Documents</b>
        <small>{files.length} files</small>
        {files.length > 0 && (
          <button type="button" className="lnk-btn right" onClick={onDownloadAll}>
            Download all files
          </button>
        )}
      </div>
      <div className="doc-list">
        {files.length ? (
          files.map((a) => (
            <DocCard key={a.id} file={a} canDelete={canDelete} onOpen={() => onOpen(a)} onDownload={() => onDownload(a)} onDelete={() => onDelete(a)} />
          ))
        ) : (
          <p className="muted pad">ยังไม่มีเอกสาร</p>
        )}
      </div>
    </div>
  )
}
