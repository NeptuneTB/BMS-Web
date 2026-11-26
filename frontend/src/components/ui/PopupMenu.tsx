import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useEscape } from '../../hooks/useEscape'

type PopupMenuProps = {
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

  useLayoutEffect(() => {
    if (!anchor || !ref.current) return
    const r = anchor.getBoundingClientRect()
    const w = ref.current.offsetWidth
    const h = ref.current.offsetHeight
    const left = align === 'right' ? r.right - w : r.left
    const below = r.bottom + 6
    const top = below + h > window.innerHeight - 8 && r.top - 6 - h >= 8 ? r.top - 6 - h : below
    setPos({ top, left: Math.max(8, Math.min(left, window.innerWidth - w - 8)) })
  }, [anchor, align])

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
        if ((e.target as HTMLElement).closest('.menu-item')) onClose()
      }}
    >
      {children}
    </div>,
    document.body,
  )
}
