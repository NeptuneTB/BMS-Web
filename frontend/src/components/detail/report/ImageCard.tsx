type ImageCardProps = {
  image: import('../../../types/attachment').Attachment
}

/** การ์ดรูป: View / Download / ลบ */
export default function ImageCard(_props: ImageCardProps) {
  /** ดูรูปขนาดใหญ่ */
  function viewImage() {
    // TODO
  }

  /** ดาวน์โหลด */
  function downloadOne() {
    // TODO
  }

  /** ลบ */
  function remove() {
    // TODO
  }

  void [viewImage, downloadOne, remove]
  return null
}
