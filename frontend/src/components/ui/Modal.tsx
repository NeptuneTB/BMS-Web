import { createPortal } from 'react-dom'
import { useEscape } from '../../hooks/useEscape'
import Icon from './Icon'

type ModalProps = {
  title?: string
  open: boolean
  onClose: () => void
  children?: React.ReactNode
  /** ปุ่มด้านล่าง */
  footer?: React.ReactNode
  wide?: boolean
  className?: string
}

/** กล่อง modal กลางจอ (คลิกพื้นหลัง / Esc เพื่อปิด) */
export default function Modal({ title, open, onClose, children, footer, wide, className = '' }: ModalProps) {
  useEscape(open, onClose)
  if (!open) return null
  return createPortal(
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'wide ' : ''}${className}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" type="button" aria-label="Close" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
