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
