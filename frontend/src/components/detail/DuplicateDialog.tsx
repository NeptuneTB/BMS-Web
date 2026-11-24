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
