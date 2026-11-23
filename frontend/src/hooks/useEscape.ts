/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ให้กดปุ่ม Esc แล้วปิดหน้าต่าง/แผงที่เปิดอยู่ล่าสุดได้ (ถ้าเปิดซ้อนกันหลายชั้นจะปิดทีละชั้น)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/CalendarModal.tsx
 *   - components/detail/SlidePanel.tsx
 *   - components/ui/Modal.tsx
 *   - components/ui/PopupMenu.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useEffect, useRef } from 'react'

// ลำดับกล่องที่เปิดอยู่ (แผง -> ปฏิทิน -> modal -> เมนู) กด Esc ปิดเฉพาะกล่องบนสุด
const stack: { current: () => void }[] = []

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !stack.length) return
    e.preventDefault()
    stack[stack.length - 1].current()
  })
}

/** ปิดกล่องด้วยปุ่ม Esc (ทำงานเฉพาะกล่องที่เปิดล่าสุด) */
export function useEscape(active: boolean, onEscape: () => void) {
  const ref = useRef(onEscape)
  useEffect(() => {
    ref.current = onEscape
  })
  useEffect(() => {
    if (!active) return
    const entry = { current: () => ref.current() }
    stack.push(entry)
    return () => {
      const i = stack.indexOf(entry)
      if (i >= 0) stack.splice(i, 1)
    }
  }, [active])
}
