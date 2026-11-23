/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รูป 1 รูปในการ์ดรูป: กดดูรูปใหญ่ หรือลบ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Icon.tsx
 *   - types/attachment.ts
 *   - utils/file.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/report/ImageGrid.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { Attachment } from '../../../types/attachment'
import { extOf, fmtSize } from '../../../utils/file'
import Icon from '../../ui/Icon'

type ImageCardProps = {
  image: Attachment
  canDelete: boolean
  onView: () => void
  onDelete: () => void
}

/** การ์ดรูป: คลิกดู / View / ลบ */
export default function ImageCard({ image: a, canDelete, onView, onDelete }: ImageCardProps) {
  return (
    <figure className="img-item">
      <div className="thumb-wrap">
        <img className="thumb" src={a.url} alt={a.name} onClick={onView} />
        {canDelete && (
          <button className="att-del" type="button" title="ลบไฟล์นี้" aria-label="Delete" onClick={onDelete}>
            <Icon name="trash" size={15} />
          </button>
        )}
      </div>
      <figcaption>{a.name}</figcaption>
      <div className="img-meta">
        <span>
          {extOf(a.name)} · {fmtSize(a.size)}
        </span>
        <button type="button" className="lnk-btn" onClick={onView}>
          View
        </button>
      </div>
    </figure>
  )
}
