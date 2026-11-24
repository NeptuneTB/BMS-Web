# `frontend/src/main.tsx`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `frontend/src/`](README.md) · ไฟล์จริง: [`frontend/src/main.tsx`](../../../../frontend/src/main.tsx)

## ไฟล์นี้ทำอะไร

จุดเริ่มต้นของโปรแกรมหน้าเว็บ — index.html เรียกไฟล์นี้ ไฟล์นี้โหลดสไตล์ทั้งหมดแล้วสั่งให้ React วาดแอปลงในกล่อง "root"

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/App.tsx`](App.tsx.md)
- [`frontend/src/index.css`](index.css.md)
- [`frontend/src/styles/variables.css`](styles/variables.css.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```tsx
import { StrictMode } from 'react'
```

ดึง StrictMode จาก React — โหมดที่ช่วยจับข้อผิดพลาดระหว่างพัฒนา (ไม่มีผลตอนใช้งานจริง)

**บรรทัด 2**

```tsx
import { createRoot } from 'react-dom/client'
```

ดึงฟังก์ชัน createRoot — ใช้เชื่อม React เข้ากับกล่องในหน้า HTML

**บรรทัด 3**

```tsx
import './styles/variables.css'
```

โหลดไฟล์ค่าสีและขนาดหลัก (ต้องมาก่อน index.css เพราะ index.css ใช้ค่าพวกนี้)

**บรรทัด 4**

```tsx
import './index.css'
```

โหลดสไตล์ทั้งหมดของเว็บ

**บรรทัด 5**

```tsx
import App from './App.tsx'
```

ดึงตัวแอป (App.tsx) มาใช้

**บรรทัด 7**

```tsx
createRoot(document.getElementById('root')!).render(
```

หากล่อง id="root" ใน index.html แล้วเริ่มวาดหน้าเว็บลงไป (เครื่องหมาย ! บอกว่ามั่นใจว่ามีกล่องนี้แน่นอน)

**บรรทัด 8–10**

```tsx
  <StrictMode>
    <App />
  </StrictMode>,
```

วาดแอป (<App />) โดยครอบด้วย StrictMode

**บรรทัด 11**

```tsx
)
```

ปิดคำสั่งวาด
