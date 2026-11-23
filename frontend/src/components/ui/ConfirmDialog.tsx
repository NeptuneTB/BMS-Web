/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้าต่างถามยืนยันก่อนทำสิ่งที่ย้อนกลับไม่ได้ เช่น ลบ
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *   - components/ui/Modal.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/MoreMenu.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - pages/manage/ManagePanel.tsx
 * ── จบคู่มือไฟล์ ──
 */
import Button from './Button'
import Modal from './Modal'

type ConfirmDialogProps = {
  open: boolean
  message: string
  title?: string
  okLabel?: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/** ยืนยันก่อนทำรายการ (เช่น Delete) */
export default function ConfirmDialog({ open, message, title = 'Confirm', okLabel = 'OK', danger, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      footer={
        <>
          <Button onClick={onCancel}>Cancel</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
            {okLabel}
          </Button>
        </>
      }
    >
      <p className="confirm-msg">{message}</p>
    </Modal>
  )
}
