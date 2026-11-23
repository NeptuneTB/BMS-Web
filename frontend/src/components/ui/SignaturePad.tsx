/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ช่องเซ็นชื่อด้วยเมาส์หรือนิ้ว แล้วเก็บเป็นรูป
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - components/ui/Button.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/sections/PersonSection.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useEffect, useRef } from 'react'
import Button from './Button'

type SignaturePadProps = {
  /** ลายเซ็นเดิม (data URL) */
  value?: string
  onChange: (dataUrl: string) => void
}

const W = 440
const H = 130

/** ช่องเซ็นชื่อด้วยเมาส์ / นิ้ว — ส่งค่าเป็น data URL ('' = ว่าง) */
export default function SignaturePad({ value, onChange }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)

  const ctx = () => {
    const c = canvasRef.current!.getContext('2d')!
    c.lineWidth = 2.4
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.strokeStyle = '#14325c'
    return c
  }

  // วาดลายเซ็นเดิมลงในช่อง (ครั้งแรกเท่านั้น) โดยรักษาสัดส่วน
  useEffect(() => {
    if (!value) return
    const img = new Image()
    img.onload = () => {
      const k = Math.min(W / img.width, H / img.height) || 1
      const w = img.width * k
      const h = img.height * k
      ctx().drawImage(img, (W - w) / 2, (H - h) / 2, w, h)
    }
    img.src = value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect()
    return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height] as const
  }

  /** เริ่มลากเส้น */
  function startDraw(e: React.PointerEvent<HTMLCanvasElement>) {
    drawing.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    const [x, y] = pos(e)
    const c = ctx()
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x + 0.1, y + 0.1)
    c.stroke()
  }

  /** ลากเส้น */
  function draw(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return
    const [x, y] = pos(e)
    const c = ctx()
    c.lineTo(x, y)
    c.stroke()
  }

  /** จบเส้น -> ส่งค่าออก */
  function endDraw() {
    if (!drawing.current) return
    drawing.current = false
    onChange(canvasRef.current!.toDataURL('image/png'))
  }

  /** ล้างลายเซ็น */
  function clear() {
    ctx().clearRect(0, 0, W, H)
    onChange('')
  }

  return (
    <div className="sig-pad">
      <canvas
        ref={canvasRef}
        className="sig-canvas"
        width={W}
        height={H}
        onPointerDown={startDraw}
        onPointerMove={draw}
        onPointerUp={endDraw}
        onPointerCancel={endDraw}
      />
      <div className="sig-tools">
        <span className="muted">เซ็นชื่อในกรอบด้านบน</span>
        <Button variant="small" onClick={clear}>
          Clear
        </Button>
      </div>
    </div>
  )
}
