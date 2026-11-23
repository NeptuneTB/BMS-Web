/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   เมนูเล็กที่เด้งออกมาใต้ปุ่ม (เช่น เมนู More) ปิดเองเมื่อกดที่อื่น
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - hooks/useEscape.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/MoreMenu.tsx
 *   - components/layout/NotificationBell.tsx
 *   - components/layout/ProfileMenu.tsx
 *   - pages/manage/ManagePanel.tsx
 *   - pages/my-request/AddRequestForm.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useEscape } from '../../hooks/useEscape'

type PopupMenuProps = {
  /** ปุ่มที่กดเปิดเมนู (null = ปิด) */
  anchor: HTMLElement | null
  onClose: () => void
  children?: React.ReactNode
  className?: string
  align?: 'left' | 'right'
}

/** เมนูป๊อปอัพใต้ปุ่ม (More / Profile / Bell) — คลิกนอกเมนูหรือ Esc เพื่อปิด */
export default function PopupMenu({ anchor, onClose, children, className = '', align = 'right' }: PopupMenuProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  useEscape(!!anchor, onClose)

  // วางเมนูใต้ปุ่ม และกันล้นจอ
  useLayoutEffect(() => {
    if (!anchor || !ref.current) return
    const r = anchor.getBoundingClientRect()
    const w = ref.current.offsetWidth
    const left = align === 'right' ? r.right - w : r.left
    setPos({ top: r.bottom + 6, left: Math.max(8, Math.min(left, window.innerWidth - w - 8)) })
  }, [anchor, align])

  // คลิกนอกเมนูแล้วปิด
  useLayoutEffect(() => {
    if (!anchor) return
    const off = (e: MouseEvent) => {
      const t = e.target as Node
      if (!ref.current?.contains(t) && !anchor.contains(t)) onClose()
    }
    document.addEventListener('mousedown', off)
    return () => document.removeEventListener('mousedown', off)
  }, [anchor, onClose])

  if (!anchor) return null
  return createPortal(
    <div
      ref={ref}
      className={`popmenu ${className}`}
      style={{ top: pos?.top ?? -9999, left: pos?.left ?? -9999 }}
      onClick={(e) => {
        // กดรายการในเมนูแล้วปิดเมนู
        if ((e.target as HTMLElement).closest('.menu-item')) onClose()
      }}
    >
      {children}
    </div>,
    document.body,
  )
}
