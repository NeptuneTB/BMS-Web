# `frontend/src/main.tsx`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/main.tsx`](../../../../../frontend/src/main.tsx) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

จุดเริ่มต้นของโปรแกรมหน้าเว็บ — index.html เรียกไฟล์นี้ ไฟล์นี้โหลดสไตล์ทั้งหมดแล้วสั่งให้ React วาดแอปลงในกล่อง "root"

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```tsx
import { StrictMode } from 'react'
```

ดึง StrictMode จาก React — โหมดที่ช่วยจับข้อผิดพลาดระหว่างพัฒนา (ไม่มีผลตอนใช้งานจริง)

**บรรทัด 15**

```tsx
import { createRoot } from 'react-dom/client'
```

ดึงฟังก์ชัน createRoot — ใช้เชื่อม React เข้ากับกล่องในหน้า HTML

**บรรทัด 16**

```tsx
import './styles/variables.css'
```

โหลดไฟล์ค่าสีและขนาดหลัก (ต้องมาก่อน index.css เพราะ index.css ใช้ค่าพวกนี้)

**บรรทัด 17**

```tsx
import './index.css'
```

โหลดสไตล์ทั้งหมดของเว็บ

**บรรทัด 18**

```tsx
import App from './App.tsx'
```

ดึงตัวแอป (App.tsx) มาใช้

**บรรทัด 20**

```tsx
createRoot(document.getElementById('root')!).render(
```

หากล่อง id="root" ใน index.html แล้วเริ่มวาดหน้าเว็บลงไป (เครื่องหมาย ! บอกว่ามั่นใจว่ามีกล่องนี้แน่นอน)

**บรรทัด 21–23**

```tsx
  <StrictMode>
    <App />
  </StrictMode>,
```

วาดแอป (<App />) โดยครอบด้วย StrictMode

**บรรทัด 24**

```tsx
)
```

ปิดคำสั่งวาด
