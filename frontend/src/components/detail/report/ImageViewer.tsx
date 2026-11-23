/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าต่างดูรูปขนาดใหญ่ พร้อมปุ่มดาวน์โหลดและปิด
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *   - components/ui/Icon.tsx
 *   - components/ui/Modal.tsx
 *   - types/attachment.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/ReportSection.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import type { Attachment } from '../../../types/attachment'
import Button from '../../ui/Button'
import Icon from '../../ui/Icon'
import Modal from '../../ui/Modal'

type ImageViewerProps = {
  images: Attachment[]
  /** รูปที่เปิด (null = ปิด) */
  index: number | null
  onDownload: (a: Attachment) => void
  onClose: () => void
}

/** ป๊อปอัพดูรูป (เลื่อนซ้าย/ขวาได้) */
export default function ImageViewer({ images, index, onDownload, onClose }: ImageViewerProps) {
  const [offset, setOffset] = useState(0)
  if (index === null || !images.length) return null
  const n = images.length
  const i = (((index + offset) % n) + n) % n
  const a = images[i]
  const close = () => {
    setOffset(0)
    onClose()
  }

  return (
    <Modal
      open
      wide
      title="รูปภาพ"
      onClose={close}
      footer={
        <>
          <Button onClick={() => onDownload(a)}>Download</Button>
          <Button onClick={close}>Close</Button>
        </>
      }
    >
      <div className="lightbox">
        <button className="icon-btn lb-nav" type="button" aria-label="Previous" onClick={() => setOffset((o) => o - 1)}>
          <Icon name="left" size={26} />
        </button>
        <img className="lb-img" src={a.url} alt={a.name} />
        <button className="icon-btn lb-nav" type="button" aria-label="Next" onClick={() => setOffset((o) => o + 1)}>
          <Icon name="right" size={26} />
        </button>
      </div>
      <div className="lb-cap">
        {a.name} ({i + 1}/{n})
      </div>
    </Modal>
  )
}
