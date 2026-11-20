type ReportSectionProps = {
  record: import('../../../types/record').MaintenanceRecord
}

/** ส่วน Report: รูป + เอกสาร, + Image / + File, Download all */
export default function ReportSection(_props: ReportSectionProps) {
  /** + Image */
  function addImage(file: File) {
    // TODO
  }

  /** + File */
  function addFile(file: File) {
    // TODO
  }

  /** Download all images */
  function downloadAllImages() {
    // TODO
  }

  /** Download all files */
  function downloadAllFiles() {
    // TODO
  }

  void [addImage, addFile, downloadAllImages, downloadAllFiles]
  return null
}
