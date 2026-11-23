/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   เอกสาร 1 ไฟล์ในรายการ: เปิด ดาวน์โหลด หรือลบ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *   - components/ui/Icon.tsx
 *   - types/attachment.ts
 *   - utils/file.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/report/DocList.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { Attachment } from '../../../types/attachment'
import { extOf, fmtSize } from '../../../utils/file'
import Button from '../../ui/Button'
import Icon from '../../ui/Icon'

type DocCardProps = {
  file: Attachment
  canDelete: boolean
  onOpen: () => void
  onDownload: () => void
  onDelete: () => void
}

/** แถวเอกสาร: Open / Download / ลบ */
export default function DocCard({ file: a, canDelete, onOpen, onDownload, onDelete }: DocCardProps) {
  const ext = extOf(a.name)
  return (
    <div className="doc-row">
      <span className={`ftype ft-${ext.toLowerCase()}`}>{ext.length > 4 ? 'FILE' : ext}</span>
      <div className="doc-name">
        <div>{a.name}</div>
        <small>
          {ext} · {fmtSize(a.size)}
        </small>
      </div>
      <div className="doc-btns">
        <Button variant="small" onClick={onOpen}>
          Open
        </Button>
        <button className="lnk-btn" type="button" onClick={onDownload}>
          Download
        </button>
        {canDelete && (
          <button className="att-del" type="button" title="ลบไฟล์นี้" aria-label="Delete" onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        )}
      </div>
    </div>
  )
}
