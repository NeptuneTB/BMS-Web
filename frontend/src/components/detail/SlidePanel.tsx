import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useEscape } from '../../hooks/useEscape'
import Icon from '../ui/Icon'

type SlidePanelProps = {
  open: boolean
  onClose: () => void
  /** ส่วนหัวแผง (วันที่ / ปุ่ม Duplicate / More) — ปุ่มปิดใส่ให้อัตโนมัติ */
  head?: React.ReactNode
  children?: React.ReactNode
}

/** แผงสไลด์ด้านขวา (ใช้ร่วมกัน: รายละเอียดอุปกรณ์ / เพิ่ม Request / จัดการบัญชี) */
export default function SlidePanel({ open, onClose, head, children }: SlidePanelProps) {
  // เลื่อนเข้าหลัง mount 1 เฟรม เพื่อให้เห็นแอนิเมชัน
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [open])
  useEscape(open, onClose)

  return createPortal(
    <aside className={'panel' + (open && shown ? ' open' : '')} aria-hidden={!open}>
      {open && (
        <>
          <div className="panel-head">
            {head ?? <div className="p-spacer" />}
            <button className="icon-btn x" type="button" aria-label="Close" onClick={onClose}>
              <Icon name="close" size={26} />
            </button>
          </div>
          <div className="panel-body">{children}</div>
        </>
      )}
    </aside>,
    document.body,
  )
}
