/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าต่างคัดลอกงาน: เลือกวันที่ใหม่แล้วสร้างงานใหม่จากหัวข้อเดิม
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/inspections.api.ts
 *   - components/ui/Button.tsx
 *   - components/ui/Modal.tsx
 *   - hooks/useToast.ts
 *   - utils/date.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailHeader.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useState } from 'react'
import { duplicateRecord } from '../../api/inspections.api'
import { toast } from '../../hooks/useToast'
import { todayStr } from '../../utils/date'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

type DuplicateDialogProps = {
  open: boolean
  recordId: string
  onClose: () => void
  onDone: (newId: string | null) => void
}

/** เลือกวันใหม่แล้ว Duplicate */
export default function DuplicateDialog({ open, recordId, onClose, onDone }: DuplicateDialogProps) {
  const [date, setDate] = useState(todayStr())

  async function submit() {
    if (!date) return toast('กรุณาระบุวันที่', 'err')
    const newId = await duplicateRecord(recordId, date)
    toast('สร้างรายการใหม่แล้ว')
    onDone(newId)
  }

  return (
    <Modal
      open={open}
      title="Duplicate request"
      onClose={onClose}
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={submit}>Duplicate</Button>
        </>
      }
    >
      <div className="form-col">
        <p>คัดลอกหัวข้อ Request (Service, Description, Location) ไปเป็นรายการใหม่ ช่วงข้อมูลช่างและลายเซ็นจะว่างให้กรอกใหม่</p>
        <label className="fld">
          วันที่ของรายการใหม่
          <input type="date" className="in" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>
    </Modal>
  )
}
