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
