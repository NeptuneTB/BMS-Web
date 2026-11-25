import { useRef, useState } from 'react'
import { useClientConfig } from '../../hooks/useClientConfig'
import { toast } from '../../hooks/useToast'
import type { Attachment, AttachmentKind } from '../../types/attachment'
import { downloadBlob, extOf } from '../../utils/file'
import { makeZip } from '../../utils/zip'
import Button from '../ui/Button'
import ConfirmDialog from '../ui/ConfirmDialog'
import Modal from '../ui/Modal'
import DocList from './report/DocList'
import ImageGrid from './report/ImageGrid'
import ImageViewer from './report/ImageViewer'
import SectionHeader from './SectionHeader'

type AttachmentsSectionProps = {
  title: string
  images: Attachment[]
  files: Attachment[]
  canEdit: boolean
  /** ชื่อไฟล์ .zip ตอน Download all = `${zipName}_images.zip` */
  zipName: string
  upload: (kind: AttachmentKind, file: File) => Promise<void>
  download: (a: Attachment) => Promise<Blob | null>
  remove: (a: Attachment) => Promise<void>
  /** หลังอัปโหลด/ลบไฟล์ (ให้แผงโหลดใหม่) */
  onChanged: () => void
}

/** ส่วนไฟล์แนบ: รูป + เอกสาร, + Image / + File, Download all (ใช้กับ Request และ Work Order) */
export default function AttachmentsSection({ title, images, files: docs, canEdit, zipName, upload: uploadOne, download, remove: removeOne, onChanged }: AttachmentsSectionProps) {
  const imageInput = useRef<HTMLInputElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const [viewIndex, setViewIndex] = useState<number | null>(null)
  const [openDoc, setOpenDoc] = useState<Attachment | null>(null)
  const [toDelete, setToDelete] = useState<Attachment | null>(null)
  // ขนาด / นามสกุลที่รับ มาจาก .env ของ backend (MAX_UPLOAD_MB, UPLOAD_FILE_EXTENSIONS)
  const cfg = useClientConfig()
  // รูปรับทุกชนิดที่เบราว์เซอร์เปิดได้ เพราะ attachments.api ย่อเป็น .jpg ก่อนอัปโหลด — ตรวจนามสกุลเฉพาะปุ่ม + File
  const fileExts = cfg.fileExtensions
  const fileAccept = fileExts.map((e) => '.' + e).join(',')

  /** + Image / + File : อัปโหลดทีละไฟล์ */
  async function upload(kind: AttachmentKind, files: FileList | null) {
    if (!files?.length) return
    let ok = 0
    for (const f of Array.from(files)) {
      if (f.size > cfg.maxUploadMb * 1048576) {
        toast(`${f.name} ใหญ่เกิน ${cfg.maxUploadMb} MB`, 'err')
        continue
      }
      if (kind === 'file' && !fileExts.includes(extOf(f.name).toLowerCase())) {
        toast(`${f.name}: รองรับเฉพาะ ${fileAccept.replaceAll(',', ' ')}`, 'err')
        continue
      }
      try {
        await uploadOne(kind, f)
        ok++
      } catch (e) {
        toast(`อัปโหลดไม่สำเร็จ: ${f.name}${e instanceof Error ? ` (${e.message})` : ''}`, 'err')
      }
    }
    if (ok) toast(`อัปโหลดแล้ว ${ok} ไฟล์`)
    onChanged()
  }

  /** ดาวน์โหลดไฟล์เดียว */
  async function downloadOne(a: Attachment) {
    const b = await download(a)
    if (!b) return toast('ไม่พบไฟล์', 'err')
    downloadBlob(b, a.name)
  }

  /** Download all images / files (รวมเป็น .zip ในเบราว์เซอร์) */
  async function downloadAll(list: Attachment[], label: string) {
    const files: { name: string; data: Uint8Array }[] = []
    const used: Record<string, number> = {}
    for (const a of list) {
      const b = await download(a)
      if (!b) continue
      const name = used[a.name] ? a.name.replace(/(\.[^.]*)?$/, ` (${used[a.name]})$1`) : a.name
      used[a.name] = (used[a.name] ?? 0) + 1
      files.push({ name, data: new Uint8Array(await b.arrayBuffer()) })
    }
    if (!files.length) return toast('ไม่มีไฟล์ให้ดาวน์โหลด', 'err')
    downloadBlob(makeZip(files), `${zipName}_${label}.zip`)
  }

  /** ลบไฟล์แนบ */
  async function remove() {
    if (!toDelete) return
    const a = toDelete
    setToDelete(null)
    await removeOne(a)
    toast('ลบไฟล์แล้ว')
    onChanged()
  }

  const isPdf = openDoc && extOf(openDoc.name) === 'PDF'

  return (
    <section className="sec report">
      <SectionHeader
        title={title}
        extra={
          canEdit && (
            <>
              <Button icon="plus" onClick={() => imageInput.current?.click()}>
                Image
              </Button>
              <Button icon="plus" onClick={() => fileInput.current?.click()}>
                File
              </Button>
            </>
          )
        }
      />
      <input
        ref={imageInput}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => upload('image', e.target.files).then(() => (e.target.value = ''))}
      />
      <input
        ref={fileInput}
        type="file"
        accept={fileAccept}
        multiple
        hidden
        onChange={(e) => upload('file', e.target.files).then(() => (e.target.value = ''))}
      />

      <ImageGrid
        images={images}
        canDelete={canEdit}
        onView={setViewIndex}
        onDelete={setToDelete}
        onDownloadAll={() => downloadAll(images, 'images')}
      />
      <DocList
        files={docs}
        canDelete={canEdit}
        onOpen={setOpenDoc}
        onDownload={downloadOne}
        onDelete={setToDelete}
        onDownloadAll={() => downloadAll(docs, 'files')}
      />

      <ImageViewer images={images} index={viewIndex} onDownload={downloadOne} onClose={() => setViewIndex(null)} />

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

      <ConfirmDialog
        open={!!toDelete}
        message={`ลบ "${toDelete?.name}" ?`}
        okLabel="Delete"
        danger
        onConfirm={remove}
        onCancel={() => setToDelete(null)}
      />
    </section>
  )
}
