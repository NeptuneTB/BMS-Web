import { createPortal } from 'react-dom'
import { useToastItems } from '../../hooks/useToast'

/** กล่องแสดง toast มุมขวาล่าง (วางครั้งเดียวใน App) — เรียกแสดงด้วย toast() จาก hooks/useToast */
export default function ToastHost() {
  const items = useToastItems()
  if (!items.length) return null
  return createPortal(
    <div id="toasts">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.type}${t.leaving ? ' out' : ''}`} role="status">
          {t.message}
        </div>
      ))}
    </div>,
    document.body,
  )
}
