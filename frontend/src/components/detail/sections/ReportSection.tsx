import { deleteAttachment, downloadAttachment, uploadAttachment } from '../../../api/attachments.api'
import type { MaintenanceRecord } from '../../../types/record'
import AttachmentsSection from '../AttachmentsSection'

type ReportSectionProps = {
  record: MaintenanceRecord
  canEdit: boolean
  /** หลังอัปโหลด/ลบไฟล์ (ให้แผงโหลดใหม่) */
  onChanged: () => void
}

/** ส่วน Report ของ Request: รูป + เอกสาร, + Image / + File, Download all */
export default function ReportSection({ record: r, canEdit, onChanged }: ReportSectionProps) {
  return (
    <AttachmentsSection
      title="Report"
      images={r.images}
      files={r.files}
      canEdit={canEdit}
      zipName={`${r.deviceId}_${r.date}`}
      upload={(kind, f) => uploadAttachment(r.id, kind, f)}
      download={(a) => downloadAttachment(r.id, a.id)}
      remove={(a) => deleteAttachment(r.id, a.id)}
      onChanged={onChanged}
    />
  )
}
