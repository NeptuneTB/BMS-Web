# `frontend/src/components/detail/sections/ReportSection.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/detail/sections/ReportSection.tsx`](../../../../../../../../frontend/src/components/detail/sections/ReportSection.tsx) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

ส่วน Report ในแผง: แสดงรูปและเอกสารของงาน, ปุ่ม + Image / + File อัปโหลด, เปิดดู, ดาวน์โหลดทีละไฟล์หรือทั้งหมด (.zip), และลบ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (25 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 26**

```tsx
import { useRef, useState } from 'react'
```

ดึง useRef (ตัวชี้ไปที่ช่องเลือกไฟล์ที่ซ่อนไว้) และ useState

**บรรทัด 27**

```tsx
import { deleteAttachment, downloadAttachment, uploadAttachment } from '../../../api/attachments.api'
```

ดึงฟังก์ชันไฟล์แนบ: ลบ ดาวน์โหลด อัปโหลด

**บรรทัด 28**

```tsx
import { toast } from '../../../hooks/useToast'
```

ดึงฟังก์ชันข้อความแจ้งเตือนชั่วคราว

**บรรทัด 29**

```tsx
import type { Attachment, AttachmentKind } from '../../../types/attachment'
```

ดึงนิยามไฟล์แนบและชนิดไฟล์

**บรรทัด 30**

```tsx
import type { MaintenanceRecord } from '../../../types/record'
```

ดึงนิยาม Request

**บรรทัด 31**

```tsx
import { downloadBlob, extOf } from '../../../utils/file'
```

ดึงตัวช่วยดาวน์โหลดและหานามสกุล

**บรรทัด 32**

```tsx
import { makeZip } from '../../../utils/zip'
```

ดึงตัวสร้างไฟล์ zip

**บรรทัด 33**

```tsx
import Button from '../../ui/Button'
```

ดึงปุ่ม

**บรรทัด 34**

```tsx
import ConfirmDialog from '../../ui/ConfirmDialog'
```

ดึงหน้าต่างยืนยัน

**บรรทัด 35**

```tsx
import Modal from '../../ui/Modal'
```

ดึงหน้าต่างกลางจอ

**บรรทัด 36**

```tsx
import DocList from '../report/DocList'
```

ดึงรายการเอกสาร

**บรรทัด 37**

```tsx
import ImageGrid from '../report/ImageGrid'
```

ดึงตารางรูป

**บรรทัด 38**

```tsx
import ImageViewer from '../report/ImageViewer'
```

ดึงหน้าต่างดูรูป

**บรรทัด 39**

```tsx
import SectionHeader from '../SectionHeader'
```

ดึงหัวส่วน

**บรรทัด 41–46**

```tsx
type ReportSectionProps = {
  record: MaintenanceRecord
  canEdit: boolean
  /** หลังอัปโหลด/ลบไฟล์ (ให้แผงโหลดใหม่) */
  onChanged: () => void
}
```

รับค่า record (Request), canEdit, onChanged (หลังอัปโหลด/ลบ ให้แผงโหลดใหม่)

**บรรทัด 48**

```tsx
const MAX_MB = 25
```

ขนาดไฟล์สูงสุด 25 MB

**บรรทัด 49**

```tsx
const FILE_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.ppt,.pptx,.zip'
```

ชนิดเอกสารที่รับ: PDF, Word, Excel, CSV, TXT, PowerPoint, ZIP

**บรรทัด 51**

```tsx
/** ส่วน Report: รูป + เอกสาร, + Image / + File, Download all */
```

คอมเมนต์

**บรรทัด 52**

```tsx
export default function ReportSection({ record: r, canEdit, onChanged }: ReportSectionProps) {
```

ประกาศชิ้นส่วน ReportSection (ตั้งชื่อย่อ record เป็น r)

**บรรทัด 53**

```tsx
  const imageInput = useRef<HTMLInputElement>(null)
```

ตัวชี้ช่องเลือกรูป (ซ่อนไว้ ปุ่ม + Image จะสั่งกดแทน)

**บรรทัด 54**

```tsx
  const fileInput = useRef<HTMLInputElement>(null)
```

ตัวชี้ช่องเลือกเอกสาร (ซ่อนไว้)

**บรรทัด 55**

```tsx
  const [viewIndex, setViewIndex] = useState<number | null>(null)
```

รูปที่กำลังเปิดดู (ลำดับที่ / null = ปิด)

**บรรทัด 56**

```tsx
  const [openDoc, setOpenDoc] = useState<Attachment | null>(null)
```

เอกสารที่กำลังเปิดดู (null = ปิด)

**บรรทัด 57**

```tsx
  const [toDelete, setToDelete] = useState<Attachment | null>(null)
```

ไฟล์ที่กำลังจะลบ (null = ไม่มี — ใช้เปิดหน้าต่างยืนยัน)

**บรรทัด 59**

```tsx
  /** + Image / + File : อัปโหลดทีละไฟล์ */
```

คอมเมนต์

**บรรทัด 60**

```tsx
  async function upload(kind: AttachmentKind, files: FileList | null) {
```

ฟังก์ชัน upload รับชนิด (รูป/เอกสาร) และไฟล์ที่เลือก

**บรรทัด 61**

```tsx
    if (!files?.length) return
```

ถ้าไม่ได้เลือกไฟล์ ไม่ต้องทำ

**บรรทัด 62**

```tsx
    for (const f of Array.from(files)) {
```

วนทีละไฟล์

**บรรทัด 63–66**

```tsx
      if (f.size > MAX_MB * 1048576) {
        toast(`${f.name} ใหญ่เกิน ${MAX_MB} MB`, 'err')
        continue
      }
```

ถ้าใหญ่เกิน 25 MB แสดงข้อความสีแดงแล้วข้ามไฟล์นี้

**บรรทัด 67–71**

```tsx
      try {
        await uploadAttachment(r.id, kind, f)
      } catch {
        toast('อัปโหลดไม่สำเร็จ: ' + f.name, 'err')
      }
```

อัปโหลด ถ้าพลาดแสดงข้อความ "อัปโหลดไม่สำเร็จ: ชื่อไฟล์"

**บรรทัด 72**

```tsx
    }
```

ปิดการวน

**บรรทัด 73**

```tsx
    toast('อัปโหลดแล้ว')
```

แสดงข้อความ "อัปโหลดแล้ว"

**บรรทัด 74**

```tsx
    onChanged()
```

บอกแผงให้โหลดใหม่

**บรรทัด 75**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 77**

```tsx
  /** ดาวน์โหลดไฟล์เดียว */
```

คอมเมนต์

**บรรทัด 78**

```tsx
  async function downloadOne(a: Attachment) {
```

ฟังก์ชัน downloadOne รับไฟล์แนบ

**บรรทัด 79**

```tsx
    const b = await downloadAttachment(r.id, a.id)
```

ขอข้อมูลไฟล์

**บรรทัด 80**

```tsx
    if (!b) return toast('ไม่พบไฟล์', 'err')
```

ถ้าไม่ได้ แสดง "ไม่พบไฟล์"

**บรรทัด 81**

```tsx
    downloadBlob(b, a.name)
```

สั่งเบราว์เซอร์ดาวน์โหลดด้วยชื่อเดิม

**บรรทัด 82**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 84**

```tsx
  /** Download all images / files (รวมเป็น .zip ในเบราว์เซอร์) */
```

คอมเมนต์

**บรรทัด 85**

```tsx
  async function downloadAll(list: Attachment[], label: string) {
```

ฟังก์ชัน downloadAll รับรายการไฟล์และป้ายชื่อ (images / files)

**บรรทัด 86**

```tsx
    const files: { name: string; data: Uint8Array }[] = []
```

เตรียมรายการไฟล์สำหรับใส่ zip

**บรรทัด 87**

```tsx
    const used: Record<string, number> = {}
```

นับชื่อไฟล์ที่ใช้แล้ว (กันชื่อซ้ำใน zip)

**บรรทัด 88**

```tsx
    for (const a of list) {
```

วนทีละไฟล์

**บรรทัด 89**

```tsx
      const b = await downloadAttachment(r.id, a.id)
```

ขอข้อมูลไฟล์

**บรรทัด 90**

```tsx
      if (!b) continue
```

ถ้าไม่ได้ ข้ามไป

**บรรทัด 91**

```tsx
      const name = used[a.name] ? a.name.replace(/(\.[^.]*)?$/, ` (${used[a.name]})$1`) : a.name
```

ถ้าชื่อซ้ำ เติม (1), (2) ก่อนนามสกุล เช่น photo (1).jpg

**บรรทัด 92**

```tsx
      used[a.name] = (used[a.name] ?? 0) + 1
```

นับชื่อนี้เพิ่ม 1

**บรรทัด 93**

```tsx
      files.push({ name, data: new Uint8Array(await b.arrayBuffer()) })
```

แปลงข้อมูลไฟล์เป็นไบต์แล้วใส่รายการ

**บรรทัด 94**

```tsx
    }
```

ปิดการวน

**บรรทัด 95**

```tsx
    if (!files.length) return toast('ไม่มีไฟล์ให้ดาวน์โหลด', 'err')
```

ถ้าไม่ได้ไฟล์เลย แสดง "ไม่มีไฟล์ให้ดาวน์โหลด"

**บรรทัด 96**

```tsx
    downloadBlob(makeZip(files), `${r.deviceId}_${r.date}_${label}.zip`)
```

สร้าง zip แล้วดาวน์โหลด ชื่อไฟล์ = รหัสอุปกรณ์_วันที่_ป้ายชื่อ.zip

**บรรทัด 97**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 99**

```tsx
  /** ลบไฟล์แนบ */
```

คอมเมนต์

**บรรทัด 100**

```tsx
  async function remove() {
```

ฟังก์ชัน remove (เรียกเมื่อกดยืนยันลบ)

**บรรทัด 101**

```tsx
    if (!toDelete) return
```

ถ้าไม่มีไฟล์ที่จะลบ ไม่ต้องทำ

**บรรทัด 102**

```tsx
    const a = toDelete
```

จำไฟล์ไว้

**บรรทัด 103**

```tsx
    setToDelete(null)
```

ปิดหน้าต่างยืนยัน

**บรรทัด 104**

```tsx
    await deleteAttachment(r.id, a.id)
```

สั่งลบ (รอให้เสร็จ)

**บรรทัด 105**

```tsx
    toast('ลบไฟล์แล้ว')
```

แสดง "ลบไฟล์แล้ว"

**บรรทัด 106**

```tsx
    onChanged()
```

บอกแผงให้โหลดใหม่

**บรรทัด 107**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 109**

```tsx
  const isPdf = openDoc && extOf(openDoc.name) === 'PDF'
```

เอกสารที่เปิดอยู่เป็น PDF ไหม (PDF แสดงตัวอย่างในเบราว์เซอร์ได้)

**บรรทัด 111**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 112**

```tsx
    <section className="sec report">
```

กล่องส่วน

**บรรทัด 113–123**

```tsx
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
```

หัวส่วน "Report" — ถ้าแก้ได้ เพิ่มปุ่ม + Image และ + File ที่สั่งกดช่องเลือกไฟล์ที่ซ่อนอยู่

**บรรทัด 124**

```tsx
      <input ref={imageInput} type="file" accept="image/*" multiple hidden onChange={(e) => upload('image', e.target.files).then(() => (e.target.value = ''))} />
```

ช่องเลือกรูป (ซ่อน รับเฉพาะรูป เลือกหลายไฟล์ได้) — เลือกแล้วอัปโหลด แล้วล้างค่าในช่อง (เลือกไฟล์เดิมซ้ำได้)

**บรรทัด 125**

```tsx
      <input ref={fileInput} type="file" accept={FILE_ACCEPT} multiple hidden onChange={(e) => upload('file', e.target.files).then(() => (e.target.value = ''))} />
```

ช่องเลือกเอกสาร (ซ่อน รับตามชนิดที่กำหนด) — เลือกแล้วอัปโหลดเช่นกัน

**บรรทัด 127**

```tsx
      <ImageGrid images={r.images} canDelete={canEdit} onView={setViewIndex} onDelete={setToDelete} onDownloadAll={() => downloadAll(r.images, 'images')} />
```

การ์ดรูป: กดดูรูป / กดลบ (เปิดหน้าต่างยืนยัน) / ดาวน์โหลดทั้งหมด

**บรรทัด 128**

```tsx
      <DocList files={r.files} canDelete={canEdit} onOpen={setOpenDoc} onDownload={downloadOne} onDelete={setToDelete} onDownloadAll={() => downloadAll(r.files, 'files')} />
```

การ์ดเอกสาร: เปิด / ดาวน์โหลด / ลบ / ดาวน์โหลดทั้งหมด

**บรรทัด 130**

```tsx
      <ImageViewer images={r.images} index={viewIndex} onDownload={downloadOne} onClose={() => setViewIndex(null)} />
```

หน้าต่างดูรูปขนาดใหญ่

**บรรทัด 132–143**

```tsx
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
```

หน้าต่างเปิดเอกสาร: หัวเรื่องเป็นชื่อไฟล์ ปุ่ม Download และ Close

**บรรทัด 144–145**

```tsx
        {isPdf && openDoc?.url ? (
          <iframe className="file-frame" src={openDoc.url} title={openDoc.name} />
```

ถ้าเป็น PDF แสดงตัวอย่างในกรอบ

**บรรทัด 146–150**

```tsx
        ) : (
          <div className="file-prev">
            <p>เบราว์เซอร์ไม่สามารถแสดงตัวอย่างไฟล์ชนิดนี้ได้ กรุณากด Download เพื่อเปิดด้วยโปรแกรมในเครื่อง</p>
          </div>
        )}
```

ไม่งั้นแสดงข้อความว่าเบราว์เซอร์แสดงตัวอย่างไม่ได้ ให้กด Download

**บรรทัด 151**

```tsx
      </Modal>
```

ปิดหน้าต่าง

**บรรทัด 153**

```tsx
      <ConfirmDialog open={!!toDelete} message={`ลบ "${toDelete?.name}" ?`} okLabel="Delete" danger onConfirm={remove} onCancel={() => setToDelete(null)} />
```

หน้าต่างยืนยันลบ: "ลบ "ชื่อไฟล์" ?" ปุ่ม Delete สีแดง

**บรรทัด 154–156**

```tsx
    </section>
  )
}
```

ปิดกล่องส่วน ปิดการส่งคืน และปิดชิ้นส่วน
