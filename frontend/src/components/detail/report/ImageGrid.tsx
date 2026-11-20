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
