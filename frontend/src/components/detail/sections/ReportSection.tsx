/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ส่วน Report ในแผง: อัปโหลด/ดู/ลบ รูปภาพและเอกสารของงาน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/attachments.api.ts
 *   - components/detail/SectionHeader.tsx
 *   - components/detail/report/DocList.tsx
 *   - components/detail/report/ImageGrid.tsx
 *   - components/detail/report/ImageViewer.tsx
 *   - components/ui/Button.tsx
 *   - components/ui/ConfirmDialog.tsx
 *   - components/ui/Modal.tsx
 *   - hooks/useToast.ts
 *   - types/attachment.ts
 *   - types/record.ts
 *   - utils/file.ts
 *   - …และอีก 1 ไฟล์ (ดู docs/code-guide/file-map.md)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useRef, useState } from 'react'
import { deleteAttachment, downloadAttachment, uploadAttachment } from '../../../api/attachments.api'
import { toast } from '../../../hooks/useToast'
import type { Attachment, AttachmentKind } from '../../../types/attachment'
import type { MaintenanceRecord } from '../../../types/record'
import { downloadBlob, extOf } from '../../../utils/file'
import { makeZip } from '../../../utils/zip'
import Button from '../../ui/Button'
import ConfirmDialog from '../../ui/ConfirmDialog'
import Modal from '../../ui/Modal'
import DocList from '../report/DocList'
import ImageGrid from '../report/ImageGrid'
import ImageViewer from '../report/ImageViewer'
import SectionHeader from '../SectionHeader'

type ReportSectionProps = {
  record: MaintenanceRecord
  canEdit: boolean
  /** หลังอัปโหลด/ลบไฟล์ (ให้แผงโหลดใหม่) */
  onChanged: () => void
}

const MAX_MB = 25
const FILE_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.ppt,.pptx,.zip'

/** ส่วน Report: รูป + เอกสาร, + Image / + File, Download all */
export default function ReportSection({ record: r, canEdit, onChanged }: ReportSectionProps) {
  const imageInput = useRef<HTMLInputElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const [viewIndex, setViewIndex] = useState<number | null>(null)
  const [openDoc, setOpenDoc] = useState<Attachment | null>(null)
  const [toDelete, setToDelete] = useState<Attachment | null>(null)

  /** + Image / + File : อัปโหลดทีละไฟล์ */
  async function upload(kind: AttachmentKind, files: FileList | null) {
    if (!files?.length) return
    for (const f of Array.from(files)) {
      if (f.size > MAX_MB * 1048576) {
        toast(`${f.name} ใหญ่เกิน ${MAX_MB} MB`, 'err')
        continue
      }
      try {
        await uploadAttachment(r.id, kind, f)
      } catch {
        toast('อัปโหลดไม่สำเร็จ: ' + f.name, 'err')
      }
    }
    toast('อัปโหลดแล้ว')
    onChanged()
  }

  /** ดาวน์โหลดไฟล์เดียว */
  async function downloadOne(a: Attachment) {
    const b = await downloadAttachment(r.id, a.id)
    if (!b) return toast('ไม่พบไฟล์', 'err')
    downloadBlob(b, a.name)
  }

  /** Download all images / files (รวมเป็น .zip ในเบราว์เซอร์) */
  async function downloadAll(list: Attachment[], label: string) {
    const files: { name: string; data: Uint8Array }[] = []
    const used: Record<string, number> = {}
    for (const a of list) {
      const b = await downloadAttachment(r.id, a.id)
      if (!b) continue
      const name = used[a.name] ? a.name.replace(/(\.[^.]*)?$/, ` (${used[a.name]})$1`) : a.name
      used[a.name] = (used[a.name] ?? 0) + 1
      files.push({ name, data: new Uint8Array(await b.arrayBuffer()) })
    }
    if (!files.length) return toast('ไม่มีไฟล์ให้ดาวน์โหลด', 'err')
    downloadBlob(makeZip(files), `${r.deviceId}_${r.date}_${label}.zip`)
  }

  /** ลบไฟล์แนบ */
  async function remove() {
    if (!toDelete) return
    const a = toDelete
    setToDelete(null)
    await deleteAttachment(r.id, a.id)
    toast('ลบไฟล์แล้ว')
    onChanged()
  }

  const isPdf = openDoc && extOf(openDoc.name) === 'PDF'

  return (
    <section className="sec report">
      <SectionHeader
        title="Report"
        extra={
          canEdit && (
            <>
              <Button icon="plus" onClick={() => imageInput.current?.click()}>Image</Button>
              <Button icon="plus" onClick={() => fileInput.current?.click()}>File</Button>
            </>
          )
        }
      />
      <input ref={imageInput} type="file" accept="image/*" multiple hidden onChange={(e) => upload('image', e.target.files).then(() => (e.target.value = ''))} />
      <input ref={fileInput} type="file" accept={FILE_ACCEPT} multiple hidden onChange={(e) => upload('file', e.target.files).then(() => (e.target.value = ''))} />

      <ImageGrid images={r.images} canDelete={canEdit} onView={setViewIndex} onDelete={setToDelete} onDownloadAll={() => downloadAll(r.images, 'images')} />
      <DocList files={r.files} canDelete={canEdit} onOpen={setOpenDoc} onDownload={downloadOne} onDelete={setToDelete} onDownloadAll={() => downloadAll(r.files, 'files')} />

      <ImageViewer images={r.images} index={viewIndex} onDownload={downloadOne} onClose={() => setViewIndex(null)} />

      <Modal
        open={!!openDoc}
        wide
        title={openDoc?.name}
        onClose={() => setOpenDoc(null)}
        footer={
          <>
            <Button onClick={() => openDoc && downloadOne(openDoc)}>Download</Button>
            <Button onClick={() => setOpenDoc(null)}>Close</Button>
          </>
        }
      >
        {isPdf && openDoc?.url ? (
          <iframe className="file-frame" src={openDoc.url} title={openDoc.name} />
        ) : (
          <div className="file-prev">
            <p>เบราว์เซอร์ไม่สามารถแสดงตัวอย่างไฟล์ชนิดนี้ได้ กรุณากด Download เพื่อเปิดด้วยโปรแกรมในเครื่อง</p>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!toDelete} message={`ลบ "${toDelete?.name}" ?`} okLabel="Delete" danger onConfirm={remove} onCancel={() => setToDelete(null)} />
    </section>
  )
}
