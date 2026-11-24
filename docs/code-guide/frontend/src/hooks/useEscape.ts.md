# `frontend/src/hooks/useEscape.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/useEscape.ts`](../../../../../frontend/src/hooks/useEscape.ts)

## ไฟล์นี้ทำอะไร

ทำให้กดปุ่ม Esc แล้วปิดกล่องที่เปิดอยู่ (แผงขวา ปฏิทิน หน้าต่าง เมนู) ได้ โดยปิดเฉพาะกล่องที่เปิดล่าสุด
วิธีทำ: เก็บกล่องที่เปิดอยู่เป็น "กองซ้อน" (stack) — เปิดกล่องใหม่วางไว้บนสุด กด Esc ปิดกล่องบนสุดก่อน

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../components/detail/SlidePanel.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](../components/ui/Modal.tsx.md)
- [`frontend/src/components/ui/PopupMenu.tsx`](../components/ui/PopupMenu.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { useEffect, useRef } from 'react'
```

ดึง useEffect (ทำหลังวาดหน้า) และ useRef (กล่องเก็บค่าที่เปลี่ยนได้โดยไม่ต้องวาดหน้าใหม่)

**บรรทัด 3**

```ts
// ลำดับกล่องที่เปิดอยู่ (แผง -> ปฏิทิน -> modal -> เมนู) กด Esc ปิดเฉพาะกล่องบนสุด
```

คอมเมนต์อธิบายตัวแปรถัดไป

**บรรทัด 4**

```ts
const stack: { current: () => void }[] = []
```

สร้างกองซ้อนว่าง ๆ ไว้เก็บ "ฟังก์ชันปิด" ของแต่ละกล่องที่เปิดอยู่ (ใช้ร่วมกันทั้งเว็บ)

**บรรทัด 6**

```ts
if (typeof window !== 'undefined') {
```

ตรวจว่ากำลังรันในเบราว์เซอร์จริง (กันพังตอนรันในเครื่องมือทดสอบที่ไม่มีหน้าต่าง)

**บรรทัด 7**

```ts
  window.addEventListener('keydown', (e) => {
```

ฟังการกดแป้นพิมพ์ทั้งหน้า (สั่งครั้งเดียวตอนโหลดไฟล์)

**บรรทัด 8**

```ts
    if (e.key !== 'Escape' || !stack.length) return
```

ถ้าปุ่มที่กดไม่ใช่ Esc หรือไม่มีกล่องเปิดอยู่เลย ไม่ต้องทำอะไร

**บรรทัด 9**

```ts
    e.preventDefault()
```

ห้ามเบราว์เซอร์ทำสิ่งที่ปกติทำเมื่อกด Esc (เช่น ออกจากโหมดเต็มจอ)

**บรรทัด 10**

```ts
    stack[stack.length - 1].current()
```

เรียกฟังก์ชันปิดของกล่องบนสุด (ตัวสุดท้ายในกอง)

**บรรทัด 11–12**

```ts
  })
}
```

ปิดการฟังแป้นพิมพ์และปิดเงื่อนไข

**บรรทัด 14**

```ts
/** ปิดกล่องด้วยปุ่ม Esc (ทำงานเฉพาะกล่องที่เปิดล่าสุด) */
```

คอมเมนต์

**บรรทัด 15**

```ts
export function useEscape(active: boolean, onEscape: () => void) {
```

ประกาศฟังก์ชัน useEscape รับ active (กล่องเปิดอยู่ไหม) และ onEscape (จะทำอะไรเมื่อกด Esc)

**บรรทัด 16**

```ts
  const ref = useRef(onEscape)
```

เก็บ onEscape ไว้ในกล่อง ref

**บรรทัด 17–19**

```ts
  useEffect(() => {
    ref.current = onEscape
  })
```

ทุกครั้งที่วาดใหม่ อัปเดต ref ให้เป็น onEscape ตัวล่าสุด (กันเรียกฟังก์ชันเก่าที่ค้างอยู่)

**บรรทัด 20**

```ts
  useEffect(() => {
```

ทำเมื่อค่า active เปลี่ยน

**บรรทัด 21**

```ts
    if (!active) return
```

ถ้ากล่องไม่ได้เปิด ไม่ต้องทำอะไร

**บรรทัด 22**

```ts
    const entry = { current: () => ref.current() }
```

สร้างรายการสำหรับกล่องนี้ — เมื่อถูกเรียกจะเรียก onEscape ตัวล่าสุดใน ref

**บรรทัด 23**

```ts
    stack.push(entry)
```

วางรายการนี้บนสุดของกองซ้อน

**บรรทัด 24–27**

```ts
    return () => {
      const i = stack.indexOf(entry)
      if (i >= 0) stack.splice(i, 1)
    }
```

เมื่อกล่องปิด (หรือหายไปจากหน้า) ให้หารายการนี้ในกองแล้วเอาออก

**บรรทัด 28**

```ts
  }, [active])
```

ทำส่วนนี้ใหม่ทุกครั้งที่ active เปลี่ยน

**บรรทัด 29**

```ts
}
```

ปิดฟังก์ชัน
