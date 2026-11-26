# `frontend/src/components/ui/SignaturePad.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/SignaturePad.tsx`](../../../../../../frontend/src/components/ui/SignaturePad.tsx) · 99 บรรทัด

## ไฟล์นี้ทำอะไร

ช่องเซ็นชื่อด้วยเมาส์ / นิ้ว แล้วเก็บเป็นรูป

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Button.tsx`](Button.tsx.md) — `Button`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/PersonSection.tsx`](../detail/sections/PersonSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `SignaturePad`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L13)

```tsx
export default function SignaturePad({ value, onChange }: SignaturePadProps)
```

ช่องเซ็นชื่อด้วยเมาส์ / นิ้ว — ส่งค่าเป็น data URL ('' = ว่าง)

#### `SignaturePad › ctx`

ฟังก์ชันย่อย · [บรรทัด 17](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L17)

```tsx
const ctx = () => {
```

#### `SignaturePad › pos`

ฟังก์ชันย่อย · [บรรทัด 39](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L39)

```tsx
const pos = (e: React.PointerEvent) => {
```

#### `SignaturePad › startDraw`

ฟังก์ชันย่อย · [บรรทัด 45](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L45)

```tsx
function startDraw(e: React.PointerEvent<HTMLCanvasElement>)
```

เริ่มลากเส้น

#### `SignaturePad › draw`

ฟังก์ชันย่อย · [บรรทัด 57](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L57)

```tsx
function draw(e: React.PointerEvent<HTMLCanvasElement>)
```

ลากเส้น

#### `SignaturePad › endDraw`

ฟังก์ชันย่อย · [บรรทัด 66](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L66)

```tsx
function endDraw()
```

จบเส้น -> ส่งค่าออก

#### `SignaturePad › clear`

ฟังก์ชันย่อย · [บรรทัด 73](../../../../../../frontend/src/components/ui/SignaturePad.tsx#L73)

```tsx
function clear()
```

ล้างลายเซ็น
