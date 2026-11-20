type DocCardProps = {
  file: import('../../../types/attachment').Attachment
}

/** การ์ดเอกสาร: Open / Download / ลบ */
export default function DocCard(_props: DocCardProps) {
  /** เปิดเอกสาร */
  function openFile() {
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

  void [openFile, downloadOne, remove]
  return null
}
