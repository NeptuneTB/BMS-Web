# `frontend/src/components/ui/SignaturePad.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/components/ui/SignaturePad.tsx`](../../../../../../../frontend/src/components/ui/SignaturePad.tsx) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ช่องเซ็นชื่อด้วยเมาส์หรือนิ้ว — วาดบนผืน canvas แล้วส่งลายเซ็นออกเป็นรูป (ข้อความ data URL) ทุกครั้งที่ยกปากกา

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import { useEffect, useRef } from 'react'
```

ดึง useEffect และ useRef

**บรรทัด 15**

```tsx
import Button from './Button'
```

ดึงปุ่ม

**บรรทัด 17–21**

```tsx
type SignaturePadProps = {
  /** ลายเซ็นเดิม (data URL) */
  value?: string
  onChange: (dataUrl: string) => void
}
```

รับค่า value (ลายเซ็นเดิม) และ onChange (ส่งลายเซ็นใหม่ออกไป)

**บรรทัด 23**

```tsx
const W = 440
```

ความกว้างของผืนวาด 440 พิกเซล

**บรรทัด 24**

```tsx
const H = 130
```

ความสูง 130 พิกเซล

**บรรทัด 26**

```tsx
/** ช่องเซ็นชื่อด้วยเมาส์ / นิ้ว — ส่งค่าเป็น data URL ('' = ว่าง) */
```

คอมเมนต์

**บรรทัด 27**

```tsx
export default function SignaturePad({ value, onChange }: SignaturePadProps) {
```

ประกาศชิ้นส่วน SignaturePad

**บรรทัด 28**

```tsx
  const canvasRef = useRef<HTMLCanvasElement>(null)
```

ตัวชี้ไปที่ผืนวาดจริงในหน้า

**บรรทัด 29**

```tsx
  const drawing = useRef(false)
```

จำว่ากำลังลากเส้นอยู่ไหม (เริ่มต้น ไม่)

**บรรทัด 31**

```tsx
  const ctx = () => {
```

ฟังก์ชันย่อ ctx: หยิบ "พู่กัน" ของผืนวาด แล้วตั้งค่า

**บรรทัด 32**

```tsx
    const c = canvasRef.current!.getContext('2d')!
```

หยิบพู่กันแบบ 2 มิติ

**บรรทัด 33**

```tsx
    c.lineWidth = 2.4
```

เส้นหนา 2.4 พิกเซล

**บรรทัด 34**

```tsx
    c.lineCap = 'round'
```

ปลายเส้นมน

**บรรทัด 35**

```tsx
    c.lineJoin = 'round'
```

มุมเส้นมน

**บรรทัด 36**

```tsx
    c.strokeStyle = '#14325c'
```

สีน้ำเงินเข้ม

**บรรทัด 37–38**

```tsx
    return c
  }
```

ส่งพู่กันกลับ และปิดฟังก์ชัน

**บรรทัด 40**

```tsx
  // วาดลายเซ็นเดิมลงในช่อง (ครั้งแรกเท่านั้น) โดยรักษาสัดส่วน
```

คอมเมนต์

**บรรทัด 41**

```tsx
  useEffect(() => {
```

ทำครั้งเดียวตอนแสดงช่องเซ็น

**บรรทัด 42**

```tsx
    if (!value) return
```

ถ้าไม่มีลายเซ็นเดิม ไม่ต้องทำ

**บรรทัด 43**

```tsx
    const img = new Image()
```

สร้างตัวรูป

**บรรทัด 44**

```tsx
    img.onload = () => {
```

เมื่อโหลดรูปลายเซ็นเดิมเสร็จ

**บรรทัด 45**

```tsx
      const k = Math.min(W / img.width, H / img.height) || 1
```

คำนวณอัตราย่อให้พอดีกรอบโดยไม่เสียสัดส่วน

**บรรทัด 46–47**

```tsx
      const w = img.width * k
      const h = img.height * k
```

ความกว้างและความสูงหลังย่อ

**บรรทัด 48**

```tsx
      ctx().drawImage(img, (W - w) / 2, (H - h) / 2, w, h)
```

วาดรูปไว้กลางกรอบ

**บรรทัด 49**

```tsx
    }
```

ปิด

**บรรทัด 50**

```tsx
    img.src = value
```

เริ่มโหลดรูปลายเซ็นเดิม

**บรรทัด 51**

```tsx
    // eslint-disable-next-line react-hooks/exhaustive-deps
```

บอกเครื่องมือตรวจโค้ดว่าตั้งใจให้ทำครั้งเดียว (ไม่ต้องเตือน)

**บรรทัด 52**

```tsx
  }, [])
```

ปิด — [] = ทำครั้งเดียว

**บรรทัด 54**

```tsx
  const pos = (e: React.PointerEvent) => {
```

ฟังก์ชันย่อ pos: แปลงตำแหน่งเมาส์บนจอ เป็นตำแหน่งบนผืนวาด

**บรรทัด 55**

```tsx
    const r = canvasRef.current!.getBoundingClientRect()
```

วัดตำแหน่งและขนาดของผืนวาดบนจอ

**บรรทัด 56**

```tsx
    return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height] as const
```

คิดสัดส่วน (เพราะผืนวาดบนจออาจถูกย่อหรือขยายจากขนาดจริง 440×130)

**บรรทัด 57**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 59**

```tsx
  /** เริ่มลากเส้น */
```

คอมเมนต์

**บรรทัด 60**

```tsx
  function startDraw(e: React.PointerEvent<HTMLCanvasElement>) {
```

ฟังก์ชัน startDraw — เมื่อกดเมาส์/นิ้วลงบนผืน

**บรรทัด 61**

```tsx
    drawing.current = true
```

จำว่ากำลังลากเส้น

**บรรทัด 62**

```tsx
    e.currentTarget.setPointerCapture(e.pointerId)
```

ให้ผืนวาดรับการเคลื่อนไหวต่อ แม้นิ้วจะลากออกนอกกรอบ

**บรรทัด 63**

```tsx
    const [x, y] = pos(e)
```

หาตำแหน่งบนผืน

**บรรทัด 64**

```tsx
    const c = ctx()
```

หยิบพู่กัน

**บรรทัด 65**

```tsx
    c.beginPath()
```

เริ่มเส้นใหม่

**บรรทัด 66**

```tsx
    c.moveTo(x, y)
```

ย้ายพู่กันไปจุดเริ่ม

**บรรทัด 67**

```tsx
    c.lineTo(x + 0.1, y + 0.1)
```

ลากเส้นสั้นมาก ๆ (ให้แตะครั้งเดียวก็เห็นเป็นจุด)

**บรรทัด 68**

```tsx
    c.stroke()
```

วาดลงผืน

**บรรทัด 69**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 71**

```tsx
  /** ลากเส้น */
```

คอมเมนต์

**บรรทัด 72**

```tsx
  function draw(e: React.PointerEvent<HTMLCanvasElement>) {
```

ฟังก์ชัน draw — เมื่อเคลื่อนเมาส์/นิ้ว

**บรรทัด 73**

```tsx
    if (!drawing.current) return
```

ถ้าไม่ได้กดอยู่ ไม่ต้องวาด

**บรรทัด 74**

```tsx
    const [x, y] = pos(e)
```

หาตำแหน่งบนผืน

**บรรทัด 75**

```tsx
    const c = ctx()
```

หยิบพู่กัน

**บรรทัด 76**

```tsx
    c.lineTo(x, y)
```

ลากเส้นต่อไปยังตำแหน่งใหม่

**บรรทัด 77**

```tsx
    c.stroke()
```

วาดลงผืน

**บรรทัด 78**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 80**

```tsx
  /** จบเส้น -> ส่งค่าออก */
```

คอมเมนต์

**บรรทัด 81**

```tsx
  function endDraw() {
```

ฟังก์ชัน endDraw — เมื่อยกเมาส์/นิ้ว

**บรรทัด 82**

```tsx
    if (!drawing.current) return
```

ถ้าไม่ได้ลากอยู่ ไม่ต้องทำ

**บรรทัด 83**

```tsx
    drawing.current = false
```

จำว่าหยุดลากแล้ว

**บรรทัด 84**

```tsx
    onChange(canvasRef.current!.toDataURL('image/png'))
```

แปลงผืนวาดทั้งหมดเป็นรูป PNG แล้วส่งออกไป

**บรรทัด 85**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 87**

```tsx
  /** ล้างลายเซ็น */
```

คอมเมนต์

**บรรทัด 88**

```tsx
  function clear() {
```

ฟังก์ชัน clear — ล้างลายเซ็น

**บรรทัด 89**

```tsx
    ctx().clearRect(0, 0, W, H)
```

ลบทุกอย่างบนผืน

**บรรทัด 90**

```tsx
    onChange('')
```

ส่งค่าว่างออกไป (ไม่มีลายเซ็น)

**บรรทัด 91**

```tsx
  }
```

ปิดฟังก์ชัน

**บรรทัด 93**

```tsx
  return (
```

เริ่มส่งคืนหน้าตา

**บรรทัด 94**

```tsx
    <div className="sig-pad">
```

กล่องครอบ

**บรรทัด 95–104**

```tsx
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
```

ผืนวาด: ผูกตัวชี้, ขนาด 440×130, และผูกเหตุการณ์ — กดลง = startDraw, เคลื่อน = draw, ยกขึ้นหรือถูกยกเลิก = endDraw

**บรรทัด 105**

```tsx
      <div className="sig-tools">
```

แถบเครื่องมือด้านล่าง

**บรรทัด 106**

```tsx
        <span className="muted">เซ็นชื่อในกรอบด้านบน</span>
```

ข้อความแนะนำ "เซ็นชื่อในกรอบด้านบน"

**บรรทัด 107–109**

```tsx
        <Button variant="small" onClick={clear}>
          Clear
        </Button>
```

ปุ่ม Clear ขนาดเล็ก กดแล้วล้าง

**บรรทัด 110–113**

```tsx
      </div>
    </div>
  )
}
```

ปิดแถบเครื่องมือ ปิดกล่อง ปิดการส่งคืน และปิดชิ้นส่วน
