/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   การ์ดรวมรูปภาพของงาน แสดงเป็นตาราง พร้อมปุ่มดาวน์โหลดทั้งหมด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/detail/report/ImageCard.tsx
 *   - types/attachment.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/ReportSection.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { Attachment } from '../../../types/attachment'
import ImageCard from './ImageCard'

type ImageGridProps = {
  images: Attachment[]
  canDelete: boolean
  onView: (index: number) => void
  onDelete: (a: Attachment) => void
  onDownloadAll: () => void
}

/** การ์ด Images: ตารางรูป + Download all images */
export default function ImageGrid({ images, canDelete, onView, onDelete, onDownloadAll }: ImageGridProps) {
  return (
    <div className="att-card">
      <div className="att-head">
        <b>Images</b>
        <small>{images.length} images</small>
        {images.length > 0 && (
          <button type="button" className="lnk-btn right" onClick={onDownloadAll}>
            Download all images
          </button>
        )}
      </div>
      <div className="img-grid">
        {images.length ? (
          images.map((a, i) => <ImageCard key={a.id} image={a} canDelete={canDelete} onView={() => onView(i)} onDelete={() => onDelete(a)} />)
        ) : (
          <p className="muted pad">ยังไม่มีรูปภาพ</p>
        )}
      </div>
    </div>
  )
}
