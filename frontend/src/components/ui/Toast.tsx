/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   กล่องแสดงข้อความแจ้งเตือนชั่วคราวมุมขวาล่าง (ข้อความมาจาก useToast)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - hooks/useToast.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/providers/AppProviders.tsx
 * ── จบคู่มือไฟล์ ──
 */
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
