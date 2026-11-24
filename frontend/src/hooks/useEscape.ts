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
